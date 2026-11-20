import { useState } from "react";
import {
  useFonts,
  DancingScript_700Bold,
} from "@expo-google-fonts/dancing-script";
import { Ionicons } from "@react-native-vector-icons/ionicons";
import { router, Link } from "expo-router";
import { supabase } from "../lib/supabase";
import { getAuthErrorMessage } from "../lib/authErrors";
import Constants from "expo-constants";
import CustomAlert from "../components/customAlert";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  Image,
  KeyboardAvoidingView,
  ScrollView,
  Platform,
} from "react-native";

export default function Recuperate() {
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
        "Introduza o seu endereço de email.",
        "error",
      );
      return;
    }

    const hostUri = Constants.expoConfig?.hostUri;

    if (!hostUri) {
      showAlert(
        "Erro",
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
        showAlert("Erro", getAuthErrorMessage(error), "error");
        return;
      }

      showAlert(
        "Email enviado!",
        "Se existir uma conta associada a este endereço, receberá instruções para redefinir a sua palavra-passe. Verifique o spam se não encontrar o email na caixa de entrada.",
        "success",
      );
    } catch (error) {
      console.error("ERRO:", error);
      showAlert("Erro", "Não foi possível contactar o servidor.", "error");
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
        contentContainerStyle={styles.container}
        keyboardShouldPersistTaps="handled"
      >
        {/* BOTÃO VOLTAR */}
        <TouchableOpacity
          style={styles.backButton}
          onPress={() =>
            router.canGoBack() ? router.back() : router.replace("/index")
          }
        >
          <Ionicons name="arrow-back" size={30} color="#000000" />
        </TouchableOpacity>

        <Text style={styles.backTitle}>Recuperar conta</Text>

        {/* LOGO */}
        <Image
          source={require("../assets/Images/Logo.png")}
          style={styles.logo}
          resizeMode="contain"
        />

        {/* TÍTULO */}
        <Text style={styles.title}>Cuidar de quem cuida!</Text>

        <Text style={styles.subtitle}>Esqueceu-se da palavra-passe?</Text>

        {/* INFORMAÇÃO */}
        <Text style={styles.description}>
          Introduza o endereço de email associado à sua conta. Enviaremos as
          instruções necessárias para redefinir a sua palavra-passe.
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
        <Text style={styles.footer}>Já tem a sua palavra-passe?</Text>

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

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    padding: 25,
    backgroundColor: "#FFFFFF",
  },

  logo: {
    width: 120,
    height: 120,
    alignSelf: "center",
    marginBottom: 10,
  },

  title: {
    fontFamily: "DancingScript_700Bold",
    fontSize: 38,
    color: "#5886D2",
    textAlign: "center",
    alignSelf: "center",
    marginBottom: 8,
  },

  subtitle: {
    fontSize: 16,
    color: "#777",
    textAlign: "center",
    marginBottom: 20,
  },

  description: {
    fontSize: 14,
    color: "#777",
    textAlign: "center",
    lineHeight: 21,
    marginBottom: 25,
  },

  input: {
    height: 55,
    borderWidth: 1,
    borderColor: "#DDD",
    borderRadius: 10,
    paddingHorizontal: 15,
    marginBottom: 15,
    fontSize: 16,
  },

  button: {
    backgroundColor: "#5886D2",
    padding: 17,
    borderRadius: 10,
    alignItems: "center",
    marginTop: 10,
  },

  buttonText: {
    color: "#FFF",
    fontSize: 16,
    fontWeight: "bold",
  },

  footer: {
    textAlign: "center",
    marginTop: 25,
    color: "#777",
  },

  link: {
    textAlign: "center",
    color: "#5886D2",
    fontWeight: "bold",
    marginTop: 8,
  },

  backButton: {
    position: "absolute",
    top: 55,
    left: 15,
    zIndex: 1,
    padding: 10,
  },

  backTitle: {
    position: "absolute",
    top: 68,
    left: 65,
    fontSize: 17,
    fontWeight: "600",
    color: "#000000",
  },
});
