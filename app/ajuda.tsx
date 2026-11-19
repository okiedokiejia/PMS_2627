import { useState } from "react";
import type { ComponentProps } from "react";
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
  Image,
  type ImageSourcePropType
} from "react-native";
import { router } from "expo-router";
import * as Linking from "expo-linking";
import { Ionicons } from "@react-native-vector-icons/ionicons";
import CustomAlert from "../components/customAlert";

type Contact = {
  id: string;
  title: string;
  subtitle: string;
  icon?: ComponentProps<typeof Ionicons>["name"]
  image?: ImageSourcePropType;
  iconColor: string;
  iconBackground: string;
  phone?: string;
};

const CONTACTS: Contact[] = [
  {
    id: "sns24",
    title: "SNS 24",
    subtitle: "808 24 24 24",
    image: require("../assets/Images/SNS_Logo.png"),
    iconColor: "#4CAF50",
    iconBackground: "#E8F5E9",
    phone: "808242424",
  },
  {
    id: "emergency",
    title: "Emergência",
    subtitle: "112 – Perigo imediato",
    icon: "call-outline",
    iconColor: "#E05A5A",
    iconBackground: "#FCEAEA",
    phone: "112",
  },
  {
    id: "support",
    title: "Apoio emocional",
    subtitle: "Outros cuidadores",
    icon: "people-outline",
    iconColor: "#5886D2",
    iconBackground: "#E3EBF8",
  },
];

export default function Ajuda() {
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
    setAlertData({ visible: true, title, message, type });
  };

  // Ligar para um contacto
  const handleCall = async (contact: Contact) => {
    // Apoio emocional ainda sem página
    if (!contact.phone) {
      showAlert(
        "Em breve",
        "?",
        "info",
      );
      return;
    }

    try {
      await Linking.openURL(`tel:${contact.phone}`);
    } catch {
      showAlert(
        "Não foi possível ligar",
        `Marque o número ${contact.subtitle.split(" – ")[0]} no seu telemóvel.`,
        "error",
      );
    }
  };

  return (
    <View style={styles.screen}>
      {/* BOTÃO VOLTAR */}
      <TouchableOpacity
        style={styles.backButton}
        onPress={() =>
          router.canGoBack() ? router.back() : router.replace("/home")
        }
      >
        <Ionicons name="arrow-back" size={30} color="#000000" />
      </TouchableOpacity>

      <Text style={styles.backTitle}>Ajuda</Text>

      <ScrollView
        contentContainerStyle={styles.container}
        showsVerticalScrollIndicator={false}
      >
        {/* MENSAGEM DE APOIO */}
        <View style={styles.banner}>
          <View style={styles.bannerHeader}>
            <Ionicons name="heart-outline" size={22} color="#C0533A" />
            <Text style={styles.bannerTitle}>Não estás sozinho/a.</Text>
          </View>

          <Text style={styles.bannerText}>
            Parece que estás a passar por um momento muito difícil. Falar com
            uma pessoa pode ajudar agora.
          </Text>
        </View>

        {/* CONTACTOS */}
        <Text style={styles.sectionTitle}>Falar com alguém agora</Text>

        {CONTACTS.map((contact) => (
          <View key={contact.id} style={styles.card}>
            <View
              style={[
                styles.iconCircle,
                { backgroundColor: contact.iconBackground },
              ]}
            >
                {contact.image ? (
                    <Image source={contact.image} style={styles.iconImage} resizeMode="contain" />
                ) : (
                    <Ionicons name={contact.icon!} size={24} color={contact.iconColor} />
                )}
            </View>

            <View style={styles.cardText}>
              <Text style={styles.cardTitle}>{contact.title}</Text>
              <Text style={styles.cardSubtitle}>{contact.subtitle}</Text>
            </View>

            <TouchableOpacity
              style={styles.callButton}
              onPress={() => void handleCall(contact)}
              activeOpacity={0.8}
            >
              <Text style={styles.callButtonText}>Ligar</Text>
            </TouchableOpacity>
          </View>
        ))}

        <Text style={styles.note}>
          Este ecrã aparece quando o assistente deteta sinais de risco, ou ao
          tocar em “Ajuda”.
        </Text>

        <View style={styles.spacer} />

        {/* VOLTAR À CONVERSA */}
        <TouchableOpacity
          style={styles.secondaryButton}
          onPress={() => router.navigate("/chat")}
          activeOpacity={0.8}
        >
          <Text style={styles.secondaryButtonText}>Voltar à conversa</Text>
        </TouchableOpacity>
      </ScrollView>

      {/* CUSTOM ALERT */}
      <CustomAlert
        visible={alertData.visible}
        title={alertData.title}
        message={alertData.message}
        type={alertData.type}
        onClose={() => setAlertData({ ...alertData, visible: false })}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: "#FFFFFF",
  },

  container: {
    flexGrow: 1,
    paddingHorizontal: 25,
    paddingTop: 125,
    paddingBottom: 30,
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
    zIndex: 1,
    fontSize: 17,
    fontWeight: "600",
    color: "#000000",
  },

  banner: {
    backgroundColor: "#F3DCD5",
    borderWidth: 1.5,
    borderColor: "#C0533A",
    borderRadius: 20,
    padding: 18,
    marginBottom: 30,
  },

  bannerHeader: {
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
    marginBottom: 10,
  },

  bannerTitle: {
    fontSize: 17,
    fontWeight: "bold",
    color: "#C0533A",
  },

  bannerText: {
    fontSize: 14,
    color: "#333333",
    lineHeight: 21,
  },

  sectionTitle: {
    fontSize: 17,
    fontWeight: "bold",
    color: "#000000",
    marginBottom: 15,
  },

  card: {
    flexDirection: "row",
    alignItems: "center",
    gap: 14,
    backgroundColor: "#FFFFFF",
    borderWidth: 1,
    borderColor: "#E5E5E5",
    borderRadius: 20,
    padding: 16,
    marginBottom: 15,
    shadowColor: "#000000",
    shadowOpacity: 0.06,
    shadowRadius: 6,
    shadowOffset: { width: 0, height: 2 },
    elevation: 2,
  },

  iconCircle: {
    width: 48,
    height: 48,
    borderRadius: 24,
    justifyContent: "center",
    alignItems: "center",
  },

  iconImage: {
  width: 32,
  height: 32,
},

  cardText: {
    flex: 1,
  },

  cardTitle: {
    fontSize: 16,
    fontWeight: "bold",
    color: "#000000",
  },

  cardSubtitle: {
    fontSize: 13,
    color: "#777777",
    marginTop: 2,
  },

  callButton: {
    backgroundColor: "#5886D2",
    paddingVertical: 10,
    paddingHorizontal: 20,
    borderRadius: 20,
  },

  callButtonText: {
    color: "#FFFFFF",
    fontSize: 14,
    fontWeight: "bold",
  },

  note: {
    fontSize: 12,
    color: "#777777",
    textAlign: "center",
    lineHeight: 18,
    marginTop: 10,
    paddingHorizontal: 10,
  },

  spacer: {
    flex: 1,
    maxHeight: 20,
  },

  secondaryButton: {
    borderWidth: 2,
    borderColor: "#5886D2",
    backgroundColor: "#FFFFFF",
    padding: 15,
    borderRadius: 30,
    alignItems: "center",
  },

  secondaryButtonText: {
    color: "#5886D2",
    fontSize: 16,
    fontWeight: "bold",
  },
});