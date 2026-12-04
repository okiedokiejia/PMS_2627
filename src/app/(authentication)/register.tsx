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
import PrivacyLink from "../../components/privacyLink";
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

import { styles } from "../../styles/authentication/register.styles";
import BackArrow from "../../components/backArrow";
import { headerStyles } from "../../styles/header.styles";
import { useSafeAreaInsets } from "react-native-safe-area-context";

export default function Register() {
  const insets = useSafeAreaInsets();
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
      showAlert("Campos em falta", "Preenche todos os campos.", "error");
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
        "As palavras-passe que introduziste não coincidem.",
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
        showAlert(
          "Não foi possível criar a conta",
          getAuthErrorMessage(error),
          "error",
        );
        return;
      }

      // Verificar se o email já está registado
      if (data.user && data.user.identities?.length === 0) {
        showAlert(
          "Email já registado",
          "Este email já está associado a uma conta. Inicia sessão ou recupera a tua palavra-passe.",
          "error",
        );
        return;
      }

      if (data.session) {
        showAlert(
          "Conta criada",
          "O teu registo foi feito com sucesso.",
          "success",
          () => router.replace("/home"),
        );
      } else {
        showAlert(
          "Quase lá!",
          "A tua conta foi criada. Consulta o teu email para confirmar o registo.",
          "success",
          () => router.replace("/login"),
        );
      }
    } catch (error) {
      showAlert(
        "Não foi possível criar a conta",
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
          { paddingTop: insets.top + 32, paddingBottom: insets.bottom + 25 },
        ]}
        keyboardShouldPersistTaps="handled"
      >
        {/* BOTÃO VOLTAR */}
        <TouchableOpacity
          style={[styles.backButton, { top: insets.top + 7 }]}
          onPress={() => router.back()}
          accessibilityRole="button"
          accessibilityLabel="Voltar"
        >
          <BackArrow />
        </TouchableOpacity>

        <Text style={[headerStyles.title, styles.backTitle, { top: insets.top + 16 }]}>Criar conta</Text>

        {/* LOGO */}
        <Image
          source={require("../../../assets/Images/Logo.png")}
          style={styles.logo}
          resizeMode="contain"
        />

        {/* TÍTULO */}
        <Text style={styles.title}>Cuidar de quem cuida!</Text>

        <Text style={styles.subtitle}>Cria a tua conta</Text>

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

        <PrivacyLink description="Ao criares uma conta, concordas com a nossa" />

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

