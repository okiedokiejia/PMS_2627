import { useState } from "react";
import {
  useFonts,
  DancingScript_700Bold,
} from "@expo-google-fonts/dancing-script";
import { Ionicons } from "@react-native-vector-icons/ionicons";
import { router } from "expo-router";
import { supabase } from "../lib/supabase";
import { getAuthErrorMessage } from "../lib/authErrors";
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

export default function ResetPassword() {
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
        "Preencha os dois campos.",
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
        showAlert("Erro", getAuthErrorMessage(error), "error");
        return;
      }

      showAlert(
        "Palavra-passe atualizada!",
        "Já pode iniciar sessão com a sua nova palavra-passe.",
        "success",
        async () => {
          await supabase.auth.signOut();
          router.replace("/login");
        }
      );
    } catch (error) {
      showAlert(
        "Erro inesperado",
        "Não foi possível atualizar a palavra-passe. Tente novamente.",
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
        contentContainerStyle={styles.container}
        keyboardShouldPersistTaps="handled"
      >
        <TouchableOpacity
          style={styles.backButton}
          onPress={() => router.replace("/login")}
        >
          <Ionicons name="arrow-back" size={30} color="#000000" />
        </TouchableOpacity>

        <Text style={styles.backTitle}>Nova palavra-passe</Text>

        <Image
          source={require("../assets/Images/Logo.png")}
          style={styles.logo}
          resizeMode="contain"
        />

        <Text style={styles.title}>Cuidar de quem cuida!</Text>

        <Text style={styles.subtitle}>
          Defina uma nova palavra-passe
        </Text>

        <Text style={styles.description}>
          Introduza e confirme a sua nova palavra-passe para recuperar o acesso
          à sua conta.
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

const styles = StyleSheet.create({
  container: {
    flexGrow: 1,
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

  passwordContainer: {
    height: 55,
    borderWidth: 1,
    borderColor: "#DDD",
    borderRadius: 10,
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 15,
    paddingHorizontal: 15,
  },

  passwordInput: {
    flex: 1,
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
