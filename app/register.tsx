import { useState } from "react";
import {
  useFonts,
  DancingScript_700Bold,
} from "@expo-google-fonts/dancing-script";
import { Ionicons } from "@react-native-vector-icons/ionicons";
import { router, Link } from "expo-router";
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

        <Text style={styles.backTitle}>Criar conta </Text>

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
        <Link href="/home" asChild>
          <TouchableOpacity style={styles.button}>
            <Text style={styles.buttonText}>Criar conta</Text>
          </TouchableOpacity>
        </Link>

        {/* LOGIN */}
        <Text style={styles.footer}>Já tens uma conta?</Text>

        <Link href="/login" style={styles.link}>
          Iniciar sessão
        </Link>
      </ScrollView>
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

  // Caixa da palavra-passe e botão Mostrar/Ocultar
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
