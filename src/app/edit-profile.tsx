import { useEffect, useState } from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  Image,
  ScrollView,
  ActivityIndicator,
  Alert,
} from "react-native";
import { Ionicons } from "@react-native-vector-icons/ionicons";
import * as ImagePicker from "expo-image-picker";
import { File } from "expo-file-system";
import { router } from "expo-router";
import { supabase } from "../lib/supabase";
import { styles } from "../styles/tabs/edit-profile.styles";

export default function EditProfile() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [avatarUrl, setAvatarUrl] = useState<string | null>(null);

  const [userId, setUserId] = useState("");
  const [avatarPath, setAvatarPath] = useState<string | null>(null);

  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  // Carregar os dados atuais do utilizador
  useEffect(() => {
    const loadUser = async () => {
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

      setAvatarPath(currentAvatarPath);

      if (currentAvatarPath) {
        const { data: signedData, error: signedError } = await supabase.storage
          .from("profile-photos")
          .createSignedUrl(currentAvatarPath, 3600);

        if (signedError) {
          console.error("Erro ao carregar fotografia:", signedError.message);
          setAvatarUrl(null);
        } else {
          setAvatarUrl(signedData.signedUrl);
        }
      } else {
        setAvatarUrl(null);
      }

      setLoading(false);
    };

    void loadUser();
  }, []);

  // Escolher e carregar uma fotografia de perfil
  const handleChangePhoto = async () => {
    const permission = await ImagePicker.requestMediaLibraryPermissionsAsync();

    if (!permission.granted) {
      Alert.alert(
        "Permissão necessária",
        "É necessário permitir o acesso à galeria para escolher uma fotografia.",
      );
      return;
    }

    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ["images"],
      allowsEditing: true,
      aspect: [1, 1],
      quality: 0.8,
    });

    if (result.canceled || !result.assets[0]) {
      return;
    }

    const asset = result.assets[0];

    setSaving(true);

    try {
      // Converter a imagem para um formato que o Supabase consegue receber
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

      // Cada fotografia tem um nome único
      const newPath = `${userId}/${Date.now()}.${extension}`;

      // Carregar a fotografia para o Storage
      const { error: uploadError } = await supabase.storage
        .from("profile-photos")
        .upload(newPath, arrayBuffer, {
          contentType,
          upsert: false,
        });

      if (uploadError) {
        throw uploadError;
      }

      // Obter o URL público da fotografia
      const { data: signedData, error: signedError } = await supabase.storage
        .from("profile-photos")
        .createSignedUrl(newPath, 3600);

      if (signedError) {
        throw signedError;
      }

      // Guardar o URL e o caminho nos dados do utilizador
      const { error: updateError } = await supabase.auth.updateUser({
        data: {
          avatar_path: newPath,
        },
      });

      if (updateError) {
        await supabase.storage.from("profile-photos").remove([newPath]);
        throw updateError;
      }

      // Eliminar a fotografia anterior, se existir
      if (avatarPath) {
        const { error: deleteError } = await supabase.storage
          .from("profile-photos")
          .remove([avatarPath]);

        if (deleteError) {
          console.warn(
            "Não foi possível eliminar a fotografia anterior:",
            deleteError.message,
          );
        }
      }

      setAvatarUrl(signedData.signedUrl);
      setAvatarPath(newPath);

      Alert.alert("Sucesso", "Fotografia de perfil atualizada.");
    } catch (error) {
      console.error("Erro ao atualizar fotografia:", error);

      Alert.alert(
        "Erro",
        "Não foi possível atualizar a fotografia. Tente novamente.",
      );
    } finally {
      setSaving(false);
    }
  };

  // Guardar o novo nome
  const handleSave = async () => {
    const trimmedName = name.trim();

    if (!trimmedName) {
      Alert.alert("Nome inválido", "Introduza o seu nome.");
      return;
    }

    setSaving(true);

    const { error } = await supabase.auth.updateUser({
      data: {
        full_name: trimmedName,
      },
    });

    setSaving(false);

    if (error) {
      console.error("Erro ao atualizar nome:", error.message);

      Alert.alert(
        "Erro",
        "Não foi possível atualizar os seus dados. Tente novamente.",
      );

      return;
    }

    setName(trimmedName);

    Alert.alert("Sucesso", "Os seus dados foram atualizados.", [
      {
        text: "OK",
        onPress: () => router.back(),
      },
    ]);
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
      {/* CABEÇALHO */}
      <TouchableOpacity style={styles.backButton} onPress={() => router.back()}>
        <Ionicons name="arrow-back" size={30} color="#000000" />
      </TouchableOpacity>

      <Text style={styles.backTitle}>Editar perfil</Text>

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
          >
            <Ionicons name="camera-outline" size={18} color="#5886D2" />
            <Text style={styles.photoButtonText}>Alterar fotografia</Text>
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
            <Ionicons name="lock-closed-outline" size={17} color="#999999" />
          </View>

          <Text style={styles.helperText}>
            O email não pode ser alterado nesta página.
          </Text>
        </View>

        {/* GUARDAR */}
        <TouchableOpacity
          style={styles.saveButton}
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
    </View>
  );
}
