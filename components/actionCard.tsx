import { Text, TouchableOpacity, StyleSheet } from "react-native";
import { Ionicons } from "@react-native-vector-icons/ionicons";

type ActionCardProps = {
  title: string;
  onPress?: () => void;
};

export default function ActionCard({ title, onPress }: ActionCardProps) {
  return (
    <TouchableOpacity style={styles.card} onPress={onPress} activeOpacity={0.7}>
      {/* TÍTULO */}
      <Text style={styles.title}>{title}</Text>

      {/* SETA */}
      <Ionicons
        name="arrow-forward"
        size={22}
        color="#000000"
        style={styles.arrow}
      />
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  card: {
    flex: 1,
    minHeight: 100,
    backgroundColor: "#FFFFFF",
    borderWidth: 1,
    borderColor: "#E5E5E5",
    borderRadius: 20,
    padding: 16,
    justifyContent: "space-between",
    shadowColor: "#000000",
    shadowOpacity: 0.06,
    shadowRadius: 6,
    shadowOffset: { width: 0, height: 2 },
    elevation: 2,
  },

  title: {
    fontSize: 16,
    fontWeight: "bold",
    color: "#000000",
  },

  arrow: {
    alignSelf: "flex-end",
  },
});
