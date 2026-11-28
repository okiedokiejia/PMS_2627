import { useState } from "react";
import type { ComponentProps } from "react";
import {
  View,
  Text,
  TouchableOpacity,
  ScrollView,
  Image,
  type ImageSourcePropType,
} from "react-native";
import { router } from "expo-router";
import * as Linking from "expo-linking";
import { Ionicons } from "@react-native-vector-icons/ionicons";
import CustomAlert from "../components/customAlert";
import { styles } from "../styles/tabs/ajuda.styles";
import BackArrow from "../components/backArrow";
import { headerStyles } from "../styles/header.styles";
import { useSafeAreaInsets } from "react-native-safe-area-context";

type Contact = {
  id: string;
  title: string;
  subtitle: string;
  icon?: ComponentProps<typeof Ionicons>["name"];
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
    image: require("../../assets/Images/SNS_Logo.png"),
    iconColor: "#4CAF50",
    iconBackground: "#E8F5E9",
    phone: "808242424",
  },
  {
    id: "emergency",
    title: "Emergência",
    subtitle: "112 – Perigo imediato",
    icon: "call-outline",
    iconColor: "#C0533A",
    iconBackground: "#FCEAEA",
    phone: "112",
  },
  {
    id: "suicide-prevention",
    title: "Linha 1411",
    subtitle: "Prevenção do suicídio\nDisponível 24h | Gratuito",
    icon: "chatbubble-ellipses-outline",
    iconColor: "#5886D2",
    iconBackground: "#E3EBF8",
    phone: "1411",
  },
];

export default function Ajuda() {
  const insets = useSafeAreaInsets();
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
    if (!contact.phone) {
      showAlert("Em breve", "Este contacto vai estar disponível em breve.", "info");
      return;
    }

    try {
      await Linking.openURL(`tel:${contact.phone}`);
    } catch {
      showAlert(
        "Não foi possível ligar",
        `Marca o número ${contact.subtitle.split(" – ")[0]} no teu telemóvel.`,
        "error",
      );
    }
  };

  return (
    <View style={styles.screen}>
      {/* BOTÃO VOLTAR */}
      <TouchableOpacity
        style={[styles.backButton, { top: insets.top + 7 }]}
        onPress={() =>
          router.canGoBack() ? router.back() : router.replace("/home")
        }
        accessibilityRole="button"
        accessibilityLabel="Voltar"
      >
        <BackArrow />
      </TouchableOpacity>

      <Text style={[headerStyles.title, styles.backTitle, { top: insets.top + 16 }]}>Ajuda</Text>

      <ScrollView
        contentContainerStyle={[
          styles.container,
          { paddingTop: insets.top + 77, paddingBottom: insets.bottom + 30 },
        ]}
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
                <Image
                  source={contact.image}
                  style={styles.iconImage}
                  resizeMode="contain"
                />
              ) : (
                <Ionicons
                  name={contact.icon!}
                  size={24}
                  color={contact.iconColor}
                />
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
              accessibilityRole="button"
              accessibilityLabel={`Ligar para ${contact.title}`}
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
          onPress={() =>
            router.navigate({ pathname: "/chat", params: { from: "/ajuda" } })
          }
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
