
import { useEffect, useState } from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  Image,
  ScrollView,
  ActivityIndicator,
} from "react-native";
import { Ionicons } from "@react-native-vector-icons/ionicons";
import * as ImagePicker from "expo-image-picker";
import { File } from "expo-file-system";
import { router } from "expo-router";
import { supabase } from "../lib/supabase";
import CustomAlert from "../components/customAlert";
import { styles } from "../styles/tabs/edit-profile.styles";

type AlertType = "success" | "error" | "info";

export default function EditProfile() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [avatarUrl, setAvatarUrl] = useState<string | null>(null);

  const [userId, setUserId] = useState("");

  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  const [alertData, setAlertData] = useState<{
    visible: boolean;
    title: string;
    message: string;
    type: AlertType;
    confirmText?: string;
    onConfirm?: () => void;
  }>({
    visible: false,
    title: "",
    message: "",
    type: "info",
  });

  const showAlert = (
    title: string,
    message: string,
    type: AlertType,
    onConfirm?: () => void,
    confirmText?: string,
  ) => {
    setAlertData({
      visible: true,
      title,
      message,
      type,
      confirmText: onConfirm ? confirmText ?? "OK" : undefined,
      onConfirm,
    });
  };

  const closeAlert = () => {
    setAlertData((current) => ({
      ...current,
      visible: false,
    }));
  };

  // Eliminar fotografias antigas da pasta do utilizador.
  // Se keepPath for indicado, essa fotografia é mantida.
  const deleteUserPhotosExcept = async (keepPath?: string) => {
    if (!userId) {
      throw new Error("ID do utilizador não disponível.");
    }

    const bucket = supabase.storage.from("profile-photos");
    const filesToDelete: string[] = [];
    const pageSize = 100;
    let offset = 0;

    while (true) {
      const { data, error } = await bucket.list(userId, {
        limit: pageSize,
        offset,
      });

      if (error) {
        throw error;
      }

      if (!data || data.length === 0) {
        break;
      }

      for (const file of data) {
        // As pastas não são ficheiros e não devem ser removidas.
        if (file.id !== null) {
          const fullPath = `${userId}/${file.name}`;

          if (fullPath !== keepPath) {
            filesToDelete.push(fullPath);
          }
        }
      }

      offset += data.length;

      if (data.length < pageSize) {
        break;
      }
    }

    // O Storage remove os ficheiros através dos respetivos caminhos.
    if (filesToDelete.length > 0) {
      const { error } = await bucket.remove(filesToDelete);

      if (error) {
        throw error;
      }
    }
  };

  // Carregar os dados atuais do utilizador.
  useEffect(() => {
    const loadUser = async () => {
      try {
        const { data, error } = await supabase.auth.getUser();

        if (error || !data.user) {
          router.replace("/");
          return;
        }

        const user = data.user;

        setUserId(user.id);
        setName(user.user_metadata?.full_name ?? "");
        setEmail(user.email ?? "");

        const currentAvatarPath = user.user_metadata?.avatar_path ?? null;


        if (currentAvatarPath) {
          const { data: signedData, error: signedError } =
            await supabase.storage
              .from("profile-photos")
              .createSignedUrl(currentAvatarPath, 3600);

          if (signedError) {
            console.error(
              "Erro ao carregar fotografia:",
              signedError.message,
            );
            setAvatarUrl(null);
          } else {
            setAvatarUrl(signedData.signedUrl);
          }
        }
      } catch (error) {
        console.error("Erro ao carregar perfil:", error);
        router.replace("/");
      } finally {
        setLoading(false);
      }
    };

    void loadUser();
  }, []);

  // Escolher e carregar uma nova fotografia.
  const handleChangePhoto = async () => {
    const permission =
      await ImagePicker.requestMediaLibraryPermissionsAsync();

    if (!permission.granted) {
      showAlert(
        "Permissão necessária",
        "É necessário permitir o acesso à galeria para escolher uma fotografia.",
        "info",
      );
      return;
    }

    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ["images"],
      allowsEditing: true,
      aspect: [1, 1],
      quality: 0.8,
    });

    if (result.canceled || !result.assets[0]) return;

    const asset = result.assets[0];

    setSaving(true);

    try {
      const file = new File(asset.uri);
      const base64 = await file.base64();

      const binaryString = atob(base64);
      const bytes = new Uint8Array(binaryString.length);

      for (let i = 0; i < binaryString.length; i++) {
        bytes[i] = binaryString.charCodeAt(i);
      }

      const arrayBuffer = bytes.buffer;

      const contentType = asset.mimeType ?? "image/jpeg";
      const extension = contentType.split("/")[1] ?? "jpg";

      const newPath = `${userId}/${Date.now()}.${extension}`;

      // 1. Carregar primeiro a nova fotografia.
      const { error: uploadError } = await supabase.storage
        .from("profile-photos")
        .upload(newPath, arrayBuffer, {
          contentType,
          upsert: false,
        });

      if (uploadError) throw uploadError;

      // 2. Criar URL para apresentar a nova fotografia.
      const { data: signedData, error: signedError } =
        await supabase.storage
          .from("profile-photos")
          .createSignedUrl(newPath, 3600);

      if (signedError) {
        await supabase.storage.from("profile-photos").remove([newPath]);
        throw signedError;
      }

      // 3. Atualizar os metadados do utilizador.
      const { error: updateError } = await supabase.auth.updateUser({
        data: {
          avatar_path: newPath,
        },
      });

      if (updateError) {
        await supabase.storage.from("profile-photos").remove([newPath]);
        throw updateError;
      }

      // 4. Atualizar a interface.
      setAvatarUrl(signedData.signedUrl);

      // 5. Eliminar todas as fotografias antigas, mantendo apenas a atual.
      let cleanupFailed = false;

      try {
        await deleteUserPhotosExcept(newPath);
      } catch (cleanupError) {
        cleanupFailed = true;
        console.error(
          "A nova fotografia foi guardada, mas não foi possível limpar todos os ficheiros antigos:",
          cleanupError,
        );
      }

      if (cleanupFailed) {
        showAlert(
          "Fotografia atualizada",
          "A nova fotografia foi guardada, mas não foi possível eliminar todas as fotografias antigas. Podes tentar novamente mais tarde.",
          "info",
        );
      } else {
        showAlert(
          "Fotografia atualizada!",
          "A tua fotografia foi atualizada. Apenas a fotografia atual ficou guardada.",
          "success",
        );
      }
    } catch (error) {
      console.error("Erro ao atualizar fotografia:", error);

      showAlert(
        "Erro",
        "Não foi possível atualizar a fotografia. Tenta novamente.",
        "error",
      );
    } finally {
      setSaving(false);
    }
  };

  // Pedir confirmação antes de remover a fotografia.
  const handleRemovePhoto = () => {
    showAlert(
      "Remover fotografia?",
      "A fotografia de perfil será removida e todas as fotografias guardadas na tua pasta serão eliminadas. Esta ação não pode ser revertida.",
      "error",
      () => void removePhoto(),
      "Remover",
    );
  };

  // Remover a fotografia atual e limpar a pasta do utilizador.
  const removePhoto = async () => {
    closeAlert();
    setSaving(true);

    try {
      // 1. Remover a referência à fotografia dos metadados.
      const { error: updateError } = await supabase.auth.updateUser({
        data: {
          avatar_path: null,
        },
      });

      if (updateError) throw updateError;

      // 2. Atualizar a interface para a imagem padrão.
      setAvatarUrl(null);

      // 3. Apagar todos os ficheiros da pasta do utilizador.
      try {
        await deleteUserPhotosExcept();
      } catch (cleanupError) {
        console.error(
          "A fotografia foi removida do perfil, mas não foi possível limpar todos os ficheiros:",
          cleanupError,
        );

        showAlert(
          "Remoção parcial",
          "A fotografia já foi removida do perfil, mas não foi possível eliminar todos os ficheiros antigos. Tenta novamente mais tarde.",
          "error",
        );

        return;
      }

      showAlert(
        "Fotografia removida",
        "A fotografia foi removida e os ficheiros associados foram eliminados.",
        "success",
      );
    } catch (error) {
      console.error("Erro ao remover fotografia:", error);

      showAlert(
        "Erro",
        "Não foi possível remover a fotografia. Tenta novamente.",
        "error",
      );
    } finally {
      setSaving(false);
    }
  };

  // Guardar o novo nome.
  const handleSave = async () => {
    const trimmedName = name.trim();

    if (!trimmedName) {
      showAlert(
        "Nome inválido",
        "Introduz o teu nome para poderes guardar as alterações.",
        "info",
      );
      return;
    }

    setSaving(true);

    try {
      const { error } = await supabase.auth.updateUser({
        data: {
          full_name: trimmedName,
        },
      });

      if (error) throw error;

      setName(trimmedName);

      showAlert(
        "Alterações guardadas!",
        "Os teus dados foram atualizados com sucesso.",
        "success",
        () => router.back(),
      );
    } catch (error) {
      console.error("Erro ao atualizar nome:", error);

      showAlert(
        "Erro",
        "Não foi possível atualizar os teus dados. Tenta novamente.",
        "error",
      );
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return (
      <View style={styles.loadingContainer}>
        <ActivityIndicator size="large" color="#5886D2" />
      </View>
    );
  }

  return (
    <View style={styles.screen}>
      {/* CABEÇALHO FIXO */}
      <View style={styles.header}>
        <TouchableOpacity
          style={styles.backButton}
          onPress={() => router.back()}
        >
          <Ionicons name="arrow-back" size={26} color="#222222" />
        </TouchableOpacity>

        <Text style={styles.backTitle}>Editar perfil</Text>

        <TouchableOpacity
          style={styles.helpButton}
          onPress={() => router.push("/ajuda")}
          activeOpacity={0.75}
        >
          <Text style={styles.helpButtonText}>Ajuda</Text>
        </TouchableOpacity>
      </View>

      <ScrollView
        contentContainerStyle={styles.container}
        showsVerticalScrollIndicator={false}
      >
        {/* FOTOGRAFIA DE PERFIL */}
        <View style={styles.avatarSection}>
          <View style={styles.avatar}>
            {avatarUrl ? (
              <Image source={{ uri: avatarUrl }} style={styles.avatarImage} />
            ) : (
              <Ionicons name="person" size={45} color="#5886D2" />
            )}
          </View>

          <TouchableOpacity
            style={styles.photoButton}
            onPress={handleChangePhoto}
            disabled={saving}
            activeOpacity={0.7}
          >
            <Ionicons name="camera-outline" size={18} color="#5886D2" />
            <Text style={styles.photoButtonText}>
              Alterar fotografia
            </Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={[
              styles.removePhotoButton,
              saving && styles.photoButtonDisabled,
            ]}
            onPress={handleRemovePhoto}
            disabled={saving}
            activeOpacity={0.7}
          >
            <Ionicons name="trash-outline" size={17} color="#C66F68" />
            <Text style={styles.removePhotoButtonText}>
              Remover fotografia
            </Text>
          </TouchableOpacity>
        </View>

        {/* NOME */}
        <View style={styles.inputSection}>
          <Text style={styles.label}>Nome completo</Text>

          <TextInput
            style={styles.input}
            value={name}
            onChangeText={setName}
            placeholder="Introduza o seu nome"
            placeholderTextColor="#999999"
            autoCapitalize="words"
            maxLength={60}
          />
        </View>

        {/* EMAIL */}
        <View style={styles.inputSection}>
          <Text style={styles.label}>Email</Text>

          <View style={[styles.input, styles.disabledInput]}>
            <Text style={styles.emailText}>{email}</Text>
            <Ionicons
              name="lock-closed-outline"
              size={17}
              color="#999999"
            />
          </View>

          <Text style={styles.helperText}>
            O email não pode ser alterado nesta página.
          </Text>
        </View>

        {/* GUARDAR */}
        <TouchableOpacity
          style={[
            styles.saveButton,
            saving && styles.saveButtonDisabled,
          ]}
          onPress={handleSave}
          disabled={saving}
          activeOpacity={0.8}
        >
          {saving ? (
            <ActivityIndicator color="#FFFFFF" />
          ) : (
            <Text style={styles.saveButtonText}>
              Guardar alterações
            </Text>
          )}
        </TouchableOpacity>
      </ScrollView>

      <CustomAlert
        visible={alertData.visible}
        title={alertData.title}
        message={alertData.message}
        type={alertData.type}
        confirmText={alertData.confirmText}
        onConfirm={alertData.onConfirm}
        onClose={closeAlert}
      />
    </View>
  );
}
