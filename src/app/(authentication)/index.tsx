import { useState } from "react";
import {
  useFonts,
  DancingScript_700Bold,
} from "@expo-google-fonts/dancing-script";
import { View, Text, Image, TouchableOpacity, StyleSheet } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { router } from "expo-router";
import { Ionicons } from "@react-native-vector-icons/ionicons";

// Cor principal da aplicação
const BLUE = "#5886D2";

export default function Index() {
  const insets = useSafeAreaInsets();
  const [privacyAccepted, setPrivacyAccepted] = useState(false);

  const [fontsLoaded] = useFonts({
    DancingScript_700Bold,
  });

  if (!fontsLoaded) {
    return null;
  }

  return (
    <View
      style={[
        styles.screen,
        { paddingTop: insets.top + 20, paddingBottom: insets.bottom + 25 },
      ]}
    >
      {/* LOGO, NOME E SUBTÍTULO */}
      <View style={styles.hero}>
        <Image
          source={require("../../../assets/Images/Logo.png")}
          style={styles.logo}
          resizeMode="contain"
        />

        <Text style={styles.title}>{"Cuidar de\nquem cuida!"}</Text>

        <Text style={styles.subtitle}>
          Um espaço para ti, que cuidas de quem precisa.
        </Text>

        {/* AVISO */}
        <View style={styles.infoCard}>
          <View style={styles.iconBox}>
            <Ionicons
              name="information-circle-outline"
              size={22}
              color={BLUE}
            />
          </View>

          <Text style={styles.infoText}>
            Esta aplicação é um apoio complementar e não substitui o
            acompanhamento profissional.
          </Text>
        </View>
      </View>

      {/* POLÍTICA DE PRIVACIDADE */}
      <TouchableOpacity
        style={styles.privacyContainer}
        onPress={() => setPrivacyAccepted(!privacyAccepted)}
        activeOpacity={0.7}
        accessibilityRole="checkbox"
        accessibilityState={{ checked: privacyAccepted }}
      >
        <View
          style={[styles.checkbox, privacyAccepted && styles.checkboxSelected]}
        >
          {privacyAccepted && (
            <Ionicons name="checkmark" size={18} color="#FFFFFF" />
          )}
        </View>

        <Text style={styles.privacyText}>
          Li e compreendi a Política de Privacidade e a informação sobre o
          tratamento dos meus dados.
        </Text>
      </TouchableOpacity>

      {/* BOTÕES */}
      <View style={styles.buttons}>
        <TouchableOpacity
          style={[styles.button, !privacyAccepted && styles.buttonDisabled]}
          disabled={!privacyAccepted}
          onPress={() => router.push("/register")}
          activeOpacity={0.8}
        >
          <Text style={styles.buttonText}>Criar conta</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.loginButton}
          onPress={() => router.push("/login")}
          activeOpacity={0.8}
        >
          <Text style={styles.loginButtonText}>Já tenho conta</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    paddingHorizontal: 25,
    backgroundColor: "#FFFFFF",
  },

  hero: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    paddingVertical: 16,
  },

  logo: {
    width: 140,
    height: 140,
    marginBottom: 10,
  },

  title: {
    fontFamily: "DancingScript_700Bold",
    fontSize: 42,
    color: BLUE,
    textAlign: "center",
    // Evitar que a letra fique cortada
    alignSelf: "stretch",
    paddingHorizontal: 6,
    marginBottom: 8,
  },

  subtitle: {
    fontSize: 16,
    color: "#777777",
    textAlign: "center",
    lineHeight: 23,
    maxWidth: 260,
  },

  infoCard: {
    alignSelf: "stretch",
    flexDirection: "row",
    alignItems: "flex-start",
    gap: 12,
    backgroundColor: "#F7F8FA",
    borderRadius: 16,
    padding: 16,
    marginTop: 28,
  },

  iconBox: {
    width: 24,
    alignItems: "center",
  },

  infoText: {
    flex: 1,
    fontSize: 14,
    color: "#555555",
    lineHeight: 21,
  },

  privacyContainer: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
    marginBottom: 18,
  },

  checkbox: {
    width: 24,
    height: 24,
    borderWidth: 2,
    borderColor: BLUE,
    borderRadius: 6,
    alignItems: "center",
    justifyContent: "center",
  },

  checkboxSelected: {
    backgroundColor: BLUE,
  },

  privacyText: {
    flex: 1,
    fontSize: 13,
    color: "#666666",
    lineHeight: 20,
    textAlign: "justify",
  },

  buttons: {
    gap: 12,
  },

  button: {
    backgroundColor: BLUE,
    paddingVertical: 16,
    borderRadius: 30,
    alignItems: "center",
  },

  buttonDisabled: {
    opacity: 0.45,
  },

  buttonText: {
    color: "#FFFFFF",
    fontSize: 16,
    fontWeight: "bold",
  },

  loginButton: {
    backgroundColor: "#FFFFFF",
    borderWidth: 1.5,
    borderColor: BLUE,
    paddingVertical: 16,
    borderRadius: 30,
    alignItems: "center",
  },

  loginButtonText: {
    color: BLUE,
    fontSize: 16,
    fontWeight: "bold",
  },
});
