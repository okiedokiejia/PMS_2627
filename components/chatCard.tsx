import { View, Text, TouchableOpacity, StyleSheet } from "react-native";
import { Ionicons } from "@react-native-vector-icons/ionicons";

type ChatCardProps = {
  onPress?: () => void;
};

export default function ChatCard({ onPress }: ChatCardProps) {
  return (
    <View style={styles.card}>
      {/* TÍTULO E SUBTÍTULO */}
      <View style={styles.header}>
        <Ionicons name="chatbubbles" size={24} color="#FFFFFF" />

        <View style={styles.headerText}>
          <Text style={styles.title}>Precisas de desabafar?</Text>
          <Text style={styles.subtitle}>Estou aqui, a qualquer hora</Text>
        </View>
      </View>

      {/* BOTÃO CONVERSAR */}
      <TouchableOpacity
        style={styles.button}
        onPress={onPress}
        activeOpacity={0.8}
      >
        <Text style={styles.buttonText}>Conversar agora</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: "#5886D2",
    borderRadius: 20,
    padding: 20,
  },

  header: {
    flexDirection: "row",
    alignItems: "flex-start",
    gap: 10,
    marginBottom: 20,
  },

  headerText: {
    flex: 1,
  },

  title: {
    fontSize: 17,
    fontWeight: "bold",
    color: "#FFFFFF",
    marginBottom: 3,
  },

  subtitle: {
    fontSize: 13,
    color: "#E3EBF8",
  },

  button: {
    backgroundColor: "#FFFFFF",
    paddingVertical: 13,
    borderRadius: 30,
    alignItems: "center",
  },

  buttonText: {
    color: "#5886D2",
    fontSize: 16,
    fontWeight: "bold",
  },
});
