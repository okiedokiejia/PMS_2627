import { Text, TouchableOpacity, StyleSheet } from "react-native";
import { Ionicons } from "@react-native-vector-icons/ionicons";

type InfoBannerProps = {
  text: string;
  onPress?: () => void;
};

export default function InfoBanner({ text, onPress }: InfoBannerProps) {
  return (
    <TouchableOpacity
      style={styles.banner}
      onPress={onPress}
      activeOpacity={0.7}
    >
      {/* ÍCONE */}
      <Ionicons name="bulb-outline" size={22} color="#C9A227" />

      {/* TEXTO */}
      <Text style={styles.text}>{text}</Text>

      {/* SETA */}
      <Ionicons name="arrow-forward" size={22} color="#C9A227" />
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  banner: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
    backgroundColor: "#FAF5DC",
    borderRadius: 20,
    padding: 16,
  },

  text: {
    flex: 1,
    fontSize: 14,
    color: "#333333",
    lineHeight: 20,
  },
});
