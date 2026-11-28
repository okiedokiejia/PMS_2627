import { useState } from "react";
import {
  useFonts,
  DancingScript_700Bold,
} from "@expo-google-fonts/dancing-script";
import { Ionicons } from "@react-native-vector-icons/ionicons";
import { router } from "expo-router";
import { supabase } from "../../lib/supabase";
import { getAuthErrorMessage } from "../../lib/authErrors";
import CustomAlert from "../../components/customAlert";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  Image,
  KeyboardAvoidingView,
  ScrollView,
  Platform,
} from "react-native";

import { styles } from "../../styles/authentication/reset-password";
import BackArrow from "../../components/backArrow";
import { headerStyles } from "../../styles/header.styles";
import { useSafeAreaInsets } from "react-native-safe-area-context";

export default function ResetPassword() {
  const insets = useSafeAreaInsets();
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [passwordVisible, setPasswordVisible] = useState(false);
  const [confirmPasswordVisible, setConfirmPasswordVisible] = useState(false);
  const [loading, setLoading] = useState(false);

  // Estado do CustomAlert
  const [alertData, setAlertData] = useState({
    visible: false,
    title: "",
    message: "",
    type: "info" as "success" | "error" | "info",
    action: null as (() => void) | null,
  });

  const showAlert = (
    title: string,
    message: string,
    type: "success" | "error" | "info",
    action?: () => void
  ) => {
    setAlertData({
      visible: true,
      title,
      message,
      type,
      action: action || null,
    });
  };

  const [fontsLoaded] = useFonts({
    DancingScript_700Bold,
  });

  const handleResetPassword = async () => {
    if (!password || !confirmPassword) {
      showAlert(
        "Campos em falta",
        "Preenche os dois campos.",
        "error"
      );
      return;
    }

    if (password.length < 6) {
      showAlert(
        "Palavra-passe inválida",
        "A palavra-passe deve ter pelo menos 6 caracteres.",
        "error"
      );
      return;
    }

    if (password !== confirmPassword) {
      showAlert(
        "Palavras-passe diferentes",
        "As palavras-passe não coincidem.",
        "error"
      );
      return;
    }

    setLoading(true);

    try {
      const { error } = await supabase.auth.updateUser({
        password: password,
      });

      if (error) {
        showAlert(
          "Não foi possível atualizar a palavra-passe",
          getAuthErrorMessage(error),
          "error",
        );
        return;
      }

      showAlert(
        "Palavra-passe atualizada",
        "Já podes iniciar sessão com a tua nova palavra-passe.",
        "success",
        async () => {
          await supabase.auth.signOut();
          router.replace("/login");
        }
      );
    } catch (error) {
      showAlert(
        "Não foi possível atualizar a palavra-passe",
        "Tenta novamente.",
        "error"
      );
    } finally {
      setLoading(false);
    }
  };

  if (!fontsLoaded) {
    return null;
  }

  return (
    <KeyboardAvoidingView
      style={{ flex: 1 }}
      behavior={Platform.OS === "ios" ? "padding" : "height"}
    >
      <ScrollView
        contentContainerStyle={[
          styles.container,
          { paddingBottom: insets.bottom + 25 },
        ]}
        keyboardShouldPersistTaps="handled"
      >
        {/* BOTÃO VOLTAR */}
        <TouchableOpacity
          style={[styles.backButton, { top: insets.top + 7 }]}
          onPress={() => router.replace("/login")}
          accessibilityRole="button"
          accessibilityLabel="Voltar"
        >
          <BackArrow />
        </TouchableOpacity>

        <Text style={[headerStyles.title, styles.backTitle, { top: insets.top + 16 }]}>Nova palavra-passe</Text>

        <Image
          source={require("../../../assets/Images/Logo.png")}
          style={styles.logo}
          resizeMode="contain"
        />

        <Text style={styles.title}>Cuidar de quem cuida!</Text>

        <Text style={styles.subtitle}>
          Define uma nova palavra-passe
        </Text>

        <Text style={styles.description}>
          Introduz e confirma a tua nova palavra-passe para recuperares o acesso
          à tua conta.
        </Text>

        {/* NOVA PALAVRA-PASSE */}
        <View style={styles.passwordContainer}>
          <TextInput
            style={styles.passwordInput}
            placeholder="Nova palavra-passe"
            value={password}
            onChangeText={setPassword}
            secureTextEntry={!passwordVisible}
          />

          <TouchableOpacity
            onPress={() => setPasswordVisible(!passwordVisible)}
          >
            <Ionicons
              name={passwordVisible ? "eye-off" : "eye"}
              size={20}
              color="#5886D2"
            />
          </TouchableOpacity>
        </View>

        {/* CONFIRMAR PALAVRA-PASSE */}
        <View style={styles.passwordContainer}>
          <TextInput
            style={styles.passwordInput}
            placeholder="Confirmar palavra-passe"
            value={confirmPassword}
            onChangeText={setConfirmPassword}
            secureTextEntry={!confirmPasswordVisible}
          />

          <TouchableOpacity
            onPress={() =>
              setConfirmPasswordVisible(!confirmPasswordVisible)
            }
          >
            <Ionicons
              name={confirmPasswordVisible ? "eye-off" : "eye"}
              size={20}
              color="#5886D2"
            />
          </TouchableOpacity>
        </View>

        {/* BOTÃO GUARDAR */}
        <TouchableOpacity
          style={styles.button}
          onPress={handleResetPassword}
          disabled={loading}
        >
          <Text style={styles.buttonText}>
            {loading ? "A guardar..." : "Alterar palavra-passe"}
          </Text>
        </TouchableOpacity>
      </ScrollView>

      {/* CUSTOM ALERT */}
      <CustomAlert
        visible={alertData.visible}
        title={alertData.title}
        message={alertData.message}
        type={alertData.type}
        onClose={() => {
          const action = alertData.action;
          setAlertData({ ...alertData, visible: false });
          action?.();
        }}
      />
    </KeyboardAvoidingView>
  );
}


