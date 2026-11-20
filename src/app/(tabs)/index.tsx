import { useState } from "react";
import {
  useFonts,
  DancingScript_700Bold,
} from "@expo-google-fonts/dancing-script";
import { View, Text, Image, TouchableOpacity, StyleSheet } from "react-native";
import { router } from "expo-router";
import { Ionicons } from "@react-native-vector-icons/ionicons";

export default function Index() {
  const [privacyAccepted, setPrivacyAccepted] = useState(false);

  const [fontsLoaded] = useFonts({
    DancingScript_700Bold,
  });

  if (!fontsLoaded) {
    return null;
  }

  return (
    <View style={styles.container}>
      {/* LOGO */}
      <Image
        source={require("../../../assets/Images/Logo.png")}
        style={styles.logo}
        resizeMode="contain"
      />

      {/* NOME DA APLICAÇÃO */}
      <Text style={styles.title}>Cuidar de quem cuida!</Text>

      <Text style={styles.subtitle}>
        Um espaço para ti, quem cuidas de quem precisa.
      </Text>

      {/* CONTEXTO */}
      <View style={styles.content}>
        <View style={styles.descriptionContainer}>
          <Ionicons
            name="information-circle-outline"
            size={22}
            color="#5886D2"
          />

          <Text style={styles.description}>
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
      >
        <View
          style={[styles.checkbox, privacyAccepted && styles.checkboxSelected]}
        >
          {privacyAccepted && <Text style={styles.checkmark}>✓</Text>}
        </View>

        <Text style={styles.privacyText}>
          Li e compreendi a Política de Privacidade e a informação sobre o
          tratamento dos meus dados.
        </Text>
      </TouchableOpacity>

      {/* BOTÃO CRIAR CONTA */}
      <TouchableOpacity
        style={[styles.button, !privacyAccepted && styles.buttonDisabled]}
        disabled={!privacyAccepted}
        onPress={() => router.push("/register")}
      >
        <Text style={styles.buttonText}>Criar conta</Text>
      </TouchableOpacity>

      {/* BOTÃO LOGIN */}
      <TouchableOpacity
        style={styles.loginButton}
        onPress={() => router.push("/login")}
      >
        <Text style={styles.loginButtonText}>Já tenho conta</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    paddingHorizontal: 25,
    backgroundColor: "#FFFFFF",
  },

  logo: {
    width: 160,
    height: 160,
    marginBottom: 10,
  },

  title: {
    fontFamily: "DancingScript_700Bold",
    fontSize: 42,
    color: "#5886D2",
    textAlign: "center",
    marginBottom: 8,
  },

  subtitle: {
    fontSize: 16,
    color: "#777777",
    textAlign: "center",
    marginBottom: 35,
  },

  content: {
    width: "100%",
  },

  descriptionContainer: {
    flexDirection: "row",
    alignItems: "flex-start",
    gap: 8,
    marginBottom: 35,
  },

  description: {
    flex: 1,
    fontSize: 14,
    color: "#666666",
    lineHeight: 21,
  },

  privacyContainer: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 25,
    gap: 12,
  },

  checkbox: {
    width: 23,
    height: 23,
    borderWidth: 1.5,
    borderColor: "#5886D2",
    borderRadius: 5,
    alignItems: "center",
    justifyContent: "center",
  },

  checkboxSelected: {
    backgroundColor: "#5886D2",
  },

  checkmark: {
    color: "#FFFFFF",
    fontSize: 17,
    fontWeight: "bold",
  },

  privacyText: {
    flex: 1,
    fontSize: 13,
    color: "#666666",
    lineHeight: 20,
  },

  button: {
    width: "100%",
    backgroundColor: "#5886D2",
    padding: 17,
    borderRadius: 10,
    alignItems: "center",
    marginBottom: 15,
  },

  buttonDisabled: {
    opacity: 0.45,
  },

  buttonText: {
    color: "#FFFFFF",
    fontSize: 17,
    fontWeight: "bold",
  },

  loginButton: {
    width: "100%",
    backgroundColor: "#FFFFFF",
    borderWidth: 1.5,
    borderColor: "#5886D2",
    padding: 17,
    borderRadius: 10,
    alignItems: "center",
  },

  loginButtonText: {
    color: "#5886D2",
    fontSize: 17,
    fontWeight: "bold",
  },
});
