import { View, Text, TouchableOpacity, StyleSheet } from "react-native";
import { Ionicons } from "@react-native-vector-icons/ionicons";

type ActivityShortcutCardProps = {
  onPress?: () => void;
};

// Atalho para as atividades de relaxamento
export default function ActivityShortcutCard({
  onPress,
}: ActivityShortcutCardProps) {
  return (
    <TouchableOpacity
      style={styles.card}
      onPress={onPress}
      activeOpacity={0.7}
      accessibilityRole="button"
      accessibilityLabel="Atividades de relaxamento. Faz uma pausa para ti"
    >
      {/* ÍCONE */}
      <Ionicons name="leaf-outline" size={24} color="#5886D2" />

      {/* TEXTO */}
      <View style={styles.textContainer}>
        <Text style={styles.label}>Atividades de relaxamento</Text>
        <Text style={styles.title}>Faz uma pausa para ti</Text>
      </View>

      {/* SETA */}
      <Ionicons name="arrow-forward" size={22} color="#5886D2" />
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  card: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
    backgroundColor: "#FFFFFF",
    borderWidth: 1,
    borderColor: "#E5E5E5",
    borderRadius: 20,
    padding: 16,
    shadowColor: "#000000",
    shadowOpacity: 0.06,
    shadowRadius: 6,
    shadowOffset: { width: 0, height: 2 },
    elevation: 2,
  },

  textContainer: {
    flex: 1,
  },

  label: {
    fontSize: 12,
    color: "#777777",
    marginBottom: 3,
  },

  title: {
    fontSize: 15,
    fontWeight: "bold",
    color: "#000000",
  },
});