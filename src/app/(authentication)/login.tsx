import { useState } from "react";
import {
  useFonts,
  DancingScript_700Bold,
} from "@expo-google-fonts/dancing-script";
import { Ionicons } from "@react-native-vector-icons/ionicons";
import { router, Link } from "expo-router";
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

import { styles } from "../../styles/authentication/login.styles";
import BackArrow from "../../components/backArrow";
import { headerStyles } from "../../styles/header.styles";
import { useSafeAreaInsets } from "react-native-safe-area-context";

export default function Login() {
  const insets = useSafeAreaInsets();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [passwordVisible, setPasswordVisible] = useState(false);
  const [loading, setLoading] = useState(false);

  // Estado do CustomAlert
  const [alertData, setAlertData] = useState({
    visible: false,
    title: "",
    message: "",
    type: "info" as "success" | "error" | "info",
  });

  const showAlert = (
    title: string,
    message: string,
    type: "success" | "error" | "info",
  ) => {
    setAlertData({
      visible: true,
      title,
      message,
      type,
    });
  };

  // Função para lidar com o login
  const handleLogin = async () => {
    if (!email.trim() || !password) {
      showAlert(
        "Campos em falta",
        "Preenche o email e a palavra-passe.",
        "error",
      );
      return;
    }

    setLoading(true);

    try {
      const { data, error } = await supabase.auth.signInWithPassword({
        email: email.trim().toLowerCase(),
        password,
      });

      if (error) {
        showAlert(
          "Não foi possível iniciar sessão",
          getAuthErrorMessage(error),
          "error",
        );
        return;
      }

      // Confirmar que existe uma sessão válida
      if (!data.session || !data.user) {
        showAlert(
          "Não foi possível iniciar sessão",
          "Não foi possível validar a tua sessão.",
          "error",
        );
        return;
      }

      router.replace("/home");
    } catch (error) {
      showAlert(
        "Não foi possível iniciar sessão",
        "Tenta novamente.",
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
        <TouchableOpacity
          style={[styles.backButton, { top: insets.top + 7 }]}
          onPress={() => router.back()} 
          accessibilityRole="button"
          accessibilityLabel="Voltar"
        >
          <BackArrow />
        </TouchableOpacity>

        <Text style={[headerStyles.title, styles.backTitle, { top: insets.top + 16 }]}>Entrar</Text>

        {/* LOGO */}
        <Image
          source={require("../../../assets/Images/Logo.png")}
          style={styles.logo}
          resizeMode="contain"
        />

        {/* TÍTULO */}
        <Text style={styles.title}>Cuidar de quem cuida!</Text>

        <Text style={styles.subtitle}>Inicia sessão na tua conta</Text>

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

        {/* RECUPERAR PALAVRA-PASSE */}
        <Link href="/recuperate" style={styles.linkRecuperate}>
          Esqueci-me da palavra-passe
        </Link>

        {/* BOTÃO ENTRAR */}
        <TouchableOpacity
          style={styles.button}
          onPress={handleLogin}
          disabled={loading}
        >
          <Text style={styles.buttonText}>
            {loading ? "A entrar..." : "Entrar"}
          </Text>
        </TouchableOpacity>

        {/* REGISTO */}
        <Text style={styles.footer}>Ainda não tens conta?</Text>

        <Link href="/register" style={styles.link}>
          Criar conta
        </Link>
      </ScrollView>

      {/* CUSTOM ALERT */}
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
