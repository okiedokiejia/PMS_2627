import { useEffect, useState } from "react";
import PrivacyLink from "../components/privacyLink";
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
import HelpButton from "../components/helpButton";
import CustomAlert from "../components/customAlert";
import { showToast } from "../lib/toast";
import {
  getLastProfilePhotoUrl,
  getProfilePhotoUrl,
  setProfilePhotoCache,
} from "../lib/profilePhoto";
import { styles } from "../styles/tabs/edit-profile.styles";
import BackArrow from "../components/backArrow";
import { headerStyles } from "../styles/header.styles";
import { useSafeAreaInsets } from "react-native-safe-area-context";

type AlertType = "success" | "error" | "info" | "warning";

export default function EditProfile() {
  const insets = useSafeAreaInsets();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [avatarUrl, setAvatarUrl] = useState<string | null | undefined>(
    getLastProfilePhotoUrl,
  );
  const [photoFailed, setPhotoFailed] = useState(false);

  // Mostrar o ícone predefinido se a fotografia demorar a carregar
  useEffect(() => {
    const timeout = setTimeout(() => {
      setAvatarUrl((current) => (current === undefined ? null : current));
    }, 3000);

    return () => clearTimeout(timeout);
  }, []);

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
      confirmText: onConfirm ? (confirmText ?? "OK") : undefined,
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

        setPhotoFailed(false);
        setAvatarUrl(await getProfilePhotoUrl(currentAvatarPath));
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
    const permission = await ImagePicker.requestMediaLibraryPermissionsAsync();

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
      const { data: signedData, error: signedError } = await supabase.storage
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
      setProfilePhotoCache(newPath, signedData.signedUrl);
      setPhotoFailed(false);
      setAvatarUrl(signedData.signedUrl);

      // 5. Eliminar todas as fotografias antigas, mantendo apenas a atual.
      try {
        await deleteUserPhotosExcept(newPath);
      } catch (cleanupError) {
        console.error(
          "A nova fotografia foi guardada, mas não foi possível limpar todos os ficheiros antigos:",
          cleanupError,
        );
      }

      showToast("Fotografia atualizada");
    } catch (error) {
      console.error("Erro ao atualizar fotografia:", error);

      showToast(
        "Não foi possível atualizar a fotografia",
        "Verifica a ligação à internet e tenta novamente.",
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
      "warning",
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
      setProfilePhotoCache(null, null);
      setAvatarUrl(null);

      // 3. Apagar todos os ficheiros da pasta do utilizador.
      try {
        await deleteUserPhotosExcept();
      } catch (cleanupError) {
        console.error(
          "A fotografia foi removida do perfil, mas não foi possível limpar todos os ficheiros:",
          cleanupError,
        );

        showToast("Fotografia removida");

        return;
      }

      showToast("Fotografia removida");
    } catch (error) {
      console.error("Erro ao remover fotografia:", error);

      showToast(
        "Não foi possível remover a fotografia",
        "Verifica a ligação à internet e tenta novamente.",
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

      showToast("Nome atualizado");
      router.back();
    } catch (error) {
      console.error("Erro ao atualizar nome:", error);

      showToast(
        "Não foi possível guardar o nome",
        "Verifica a ligação à internet e tenta novamente.",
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
      <View
        style={[
          styles.header,
          { height: insets.top + 60, paddingTop: insets.top },
        ]}
      >
        <TouchableOpacity
          style={styles.backButton}
          onPress={() => router.back()}
          accessibilityRole="button"
          accessibilityLabel="Voltar"
        >
          <BackArrow />
        </TouchableOpacity>

        <Text style={[headerStyles.title, styles.backTitle]}>
          Editar perfil
        </Text>

        <HelpButton style={styles.helpButton} />
      </View>

      <ScrollView
        contentContainerStyle={[
          styles.container,
          { paddingBottom: insets.bottom + 40 },
        ]}
        showsVerticalScrollIndicator={false}
      >
        {/* FOTOGRAFIA DE PERFIL */}
        <View style={styles.avatarSection}>
          <View
            style={[
              styles.avatar,
              (!avatarUrl || photoFailed) && styles.avatarEmpty,
            ]}
          >
            {avatarUrl && !photoFailed ? (
              <Image
                source={{ uri: avatarUrl }}
                style={styles.avatarImage}
                onError={() => setPhotoFailed(true)}
              />
            ) : avatarUrl !== undefined ? (
              <Ionicons name="person-circle" size={110} color="#5886D2" />
            ) : null}
          </View>

          <TouchableOpacity
            style={styles.photoButton}
            onPress={handleChangePhoto}
            disabled={saving}
            activeOpacity={0.7}
          >
            <Ionicons name="camera-outline" size={18} color="#5886D2" />
            <Text style={styles.photoButtonText}>Alterar fotografia</Text>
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
            <Ionicons name="trash-outline" size={17} color="#E8663D" />
            <Text style={styles.removePhotoButtonText}>Remover fotografia</Text>
          </TouchableOpacity>
        </View>

        {/* INFORMAÇÃO SOBRE A PRIVACIDADE */}
        <View style={styles.privacyNotice}>
          <Ionicons
            name="information-circle-outline"
            size={18}
            color="#5886D2"
          />

          <View style={styles.privacyContent}>
            <Text style={styles.privacyNoticeText}>
              Os dados do teu perfil, como o nome, o email e a fotografia, são
              utilizados para gerir a tua conta. A fotografia é armazenada num
              espaço público, pelo que deves evitar utilizar imagens que
              contenham informações pessoais ou sensíveis que não queiras tornar
              públicas. Quando substituis ou removes a fotografia, a aplicação
              tenta eliminar as imagens anteriores.
            </Text>

            <PrivacyLink 
              description="Para saberes mais sobre o tratamento dos teus dados, consulta a nossa" 
              showIcon={false}
            />
          </View>
        </View>

        {/* NOME */}
        <View style={styles.inputSection}>
          <Text style={styles.label}>Nome completo</Text>

          <TextInput
            style={styles.input}
            value={name}
            onChangeText={setName}
            placeholder="Introduz o teu nome"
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
            <Ionicons name="lock-closed-outline" size={17} color="#999999" />
          </View>

          <Text style={styles.helperText}>
            O email não pode ser alterado nesta página.
          </Text>
        </View>

        {/* GUARDAR */}
        <TouchableOpacity
          style={[styles.saveButton, saving && styles.saveButtonDisabled]}
          onPress={handleSave}
          disabled={saving}
          activeOpacity={0.8}
        >
          {saving ? (
            <ActivityIndicator color="#FFFFFF" />
          ) : (
            <Text style={styles.saveButtonText}>Guardar alterações</Text>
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
