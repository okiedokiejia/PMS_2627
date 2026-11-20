import { useState } from "react";
import {
  useFonts,
  DancingScript_700Bold,
} from "@expo-google-fonts/dancing-script";
import { Ionicons } from "@react-native-vector-icons/ionicons";
import { router, Link } from "expo-router";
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

export default function Register() {
  // Estado dos campos de entrada
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  // Estados para mostrar/esconder as palavras-passe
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
    action?: () => void,
  ) => {
    setAlertData({
      visible: true,
      title,
      message,
      type,
      action: action || null,
    });
  };

  // Função para lidar com o registo
  const handleRegister = async () => {
    if (!name.trim() || !email.trim() || !password || !confirmPassword) {
      showAlert("Campos em falta", "Preencha todos os campos.", "error");
      return;
    }

    if (password.length < 6) {
      showAlert(
        "Palavra-passe inválida",
        "A palavra-passe deve ter pelo menos 6 caracteres.",
        "error",
      );
      return;
    }

    if (password !== confirmPassword) {
      showAlert(
        "Palavras-passe diferentes",
        "As palavras-passe que introduziu não coincidem.",
        "error",
      );
      return;
    }

    setLoading(true);

    try {
      const { data, error } = await supabase.auth.signUp({
        email: email.trim().toLowerCase(),
        password: password,
        options: {
          data: {
            full_name: name.trim(),
          },
        },
      });

      if (error) {
        showAlert("Erro ao criar conta", getAuthErrorMessage(error), "error");
        return;
      }

      // Verificar se o email já está registado
      if (data.user && data.user.identities?.length === 0) {
        showAlert(
          "Email já registado",
          "Este email já está associado a uma conta. Inicie sessão ou recupere a sua palavra-passe.",
          "error",
        );
        return;
      }

      if (data.session) {
        showAlert(
          "Conta criada!",
          "O seu registo foi efetuado com sucesso.",
          "success",
          () => router.replace("/home"),
        );
      } else {
        showAlert(
          "Quase lá!",
          "A sua conta foi criada. Consulte o seu email para confirmar o registo.",
          "success",
          () => router.replace("/login"),
        );
      }
    } catch (error) {
      showAlert(
        "Erro inesperado",
        "Não foi possível criar a conta. Tente novamente.",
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
        contentContainerStyle={styles.container}
        keyboardShouldPersistTaps="handled"
      >
        {/* BOTÃO VOLTAR */}
        <TouchableOpacity
          style={styles.backButton}
          onPress={() => router.back()}
        >
          <Ionicons name="arrow-back" size={30} color="#000000" />
        </TouchableOpacity>

        <Text style={styles.backTitle}>Criar conta</Text>

        {/* LOGO */}
        <Image
          source={require("../assets/Images/Logo.png")}
          style={styles.logo}
          resizeMode="contain"
        />

        {/* TÍTULO */}
        <Text style={styles.title}>Cuidar de quem cuida!</Text>

        <Text style={styles.subtitle}>
          Preencha os seus dados para criar uma conta
        </Text>

        {/* NOME */}
        <TextInput
          style={styles.input}
          placeholder="Nome"
          value={name}
          onChangeText={setName}
          autoCapitalize="words"
        />

        {/* EMAIL */}
        <TextInput
          style={styles.input}
          placeholder="Email"
          value={email}
          onChangeText={setEmail}
          keyboardType="email-address"
          autoCapitalize="none"
        />

        {/* PALAVRA-PASSE */}
        <View style={styles.passwordContainer}>
          <TextInput
            style={styles.passwordInput}
            placeholder="Palavra-passe"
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
            onPress={() => setConfirmPasswordVisible(!confirmPasswordVisible)}
          >
            <Ionicons
              name={confirmPasswordVisible ? "eye-off" : "eye"}
              size={20}
              color="#5886D2"
            />
          </TouchableOpacity>
        </View>

        {/* BOTÃO REGISTAR */}
        <TouchableOpacity
          style={styles.button}
          onPress={handleRegister}
          disabled={loading}
        >
          <Text style={styles.buttonText}>
            {loading ? "A criar conta..." : "Criar conta"}
          </Text>
        </TouchableOpacity>

        {/* LOGIN */}
        <Text style={styles.footer}>Já tens uma conta?</Text>

        <Link href="/login" style={styles.link}>
          Iniciar sessão
        </Link>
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
