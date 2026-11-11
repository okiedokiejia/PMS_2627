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
} from "react-native";

export default function Recuperate() {
  // Estado do campo de email
  const [email, setEmail] = useState("");

  // Carregar fonte
  const [fontsLoaded] = useFonts({
    DancingScript_700Bold,
  });

  if (!fontsLoaded) {
    return null;
  }

  return (
    <View style={styles.container}>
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
      <TouchableOpacity style={styles.button}>
        <Text style={styles.buttonText}>Recuperar palavra-passe</Text>
      </TouchableOpacity>

      {/* VOLTAR AO LOGIN */}
      <Text style={styles.footer}>Já tem a sua palavra-passe?</Text>

      <Link href="/login" style={styles.link}>
        Iniciar sessão
      </Link>
    </View>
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
