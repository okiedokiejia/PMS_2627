import { useState } from "react";
import {
  useFonts,
  DancingScript_700Bold,
} from "@expo-google-fonts/dancing-script";
import { router, Link } from "expo-router";
import { supabase } from "../../lib/supabase";
import { getAuthErrorMessage } from "../../lib/authErrors";
import Constants from "expo-constants";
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

import { styles } from "../../styles/authentication/recuperate.styles";
import BackArrow from "../../components/backArrow";
import { headerStyles } from "../../styles/header.styles";
import { useSafeAreaInsets } from "react-native-safe-area-context";

export default function Recuperate() {
  const insets = useSafeAreaInsets();
  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(false);

  // Estado do alerta personalizado
  const [alertData, setAlertData] = useState({
    visible: false,
    title: "",
    message: "",
    type: "info" as "success" | "error" | "info",
  });

  // Função para mostrar o alerta
  const showAlert = (
    title: string,
    message: string,
    type: "success" | "error" | "info" = "info",
  ) => {
    setAlertData({
      visible: true,
      title,
      message,
      type,
    });
  };

  const handleRecover = async () => {
    if (!email.trim()) {
      showAlert(
        "Email em falta",
        "Introduz o teu endereço de email.",
        "error",
      );
      return;
    }

    const hostUri = Constants.expoConfig?.hostUri;

    if (!hostUri) {
      showAlert(
        "Não foi possível enviar o email",
        "Não foi possível obter o endereço do Expo Go.",
        "error",
      );
      return;
    }

    const redirectTo = `exp://${hostUri}/--/reset-password`;

    console.log("REDIRECT URL:", redirectTo);

    setLoading(true);

    try {
      const { error } = await supabase.auth.resetPasswordForEmail(
        email.trim().toLowerCase(),
        {
          redirectTo,
        },
      );

      console.log("URL ENVIADO AO SUPABASE:", JSON.stringify(redirectTo));

      if (error) {
        console.log("ERRO SUPABASE:", error.message);
        showAlert(
          "Não foi possível enviar o email",
          getAuthErrorMessage(error),
          "error",
        );
        return;
      }

      showAlert(
        "Email enviado",
        "Se existir uma conta associada a este endereço, vais receber instruções para redefinir a tua palavra-passe. Verifica o spam se não encontrares o email na caixa de entrada.",
        "success",
      );
    } catch (error) {
      console.error("ERRO:", error);
      showAlert(
        "Não foi possível enviar o email",
        "Verifica a ligação à internet e tenta novamente.",
        "error",
      );
    } finally {
      setLoading(false);
    }
  };

  // Carregar fonte
  const [fontsLoaded] = useFonts({
    DancingScript_700Bold,
  });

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
          onPress={() =>
            router.canGoBack() ? router.back() : router.replace("/index")
          }
          accessibilityRole="button"
          accessibilityLabel="Voltar"
        >
          <BackArrow />
        </TouchableOpacity>

        <Text style={[headerStyles.title, styles.backTitle, { top: insets.top + 16 }]}>Recuperar conta</Text>

        {/* LOGO */}
        <Image
          source={require("../../../assets/Images/Logo.png")}
          style={styles.logo}
          resizeMode="contain"
        />

        {/* TÍTULO */}
        <Text style={styles.title}>Cuidar de quem cuida!</Text>

        <Text style={styles.subtitle}>Esqueceste-te da palavra-passe?</Text>

        {/* INFORMAÇÃO */}
        <Text style={styles.description}>
          Introduz o endereço de email associado à tua conta. Vamos enviar-te as
          instruções para redefinires a tua palavra-passe.
        </Text>

        {/* EMAIL */}
        <TextInput
          style={styles.input}
          placeholder="Email"
          value={email}
          onChangeText={setEmail}
          keyboardType="email-address"
          autoCapitalize="none"
        />

        {/* BOTÃO RECUPERAR */}
        <TouchableOpacity
          style={styles.button}
          onPress={handleRecover}
          disabled={loading}
        >
          <Text style={styles.buttonText}>
            {loading ? "A enviar..." : "Enviar instruções"}
          </Text>
        </TouchableOpacity>

        {/* VOLTAR AO LOGIN */}
        <Text style={styles.footer}>Lembraste-te da palavra-passe?</Text>

        <Link href="/login" style={styles.link}>
          Iniciar sessão
        </Link>
      </ScrollView>

      {/* ALERTA PERSONALIZADO */}
      <CustomAlert
        visible={alertData.visible}
        title={alertData.title}
        message={alertData.message}
        type={alertData.type}
        onClose={() => setAlertData({ ...alertData, visible: false })}
      />
    </KeyboardAvoidingView>
  );
}

