import {
  Text,
  TouchableOpacity,
  StyleSheet,
  type StyleProp,
  type ViewStyle,
} from "react-native";
import { router } from "expo-router";

type HelpButtonProps = {
  onPress?: () => void;
  style?: StyleProp<ViewStyle>;
};

// Botão "Ajuda" usado no cabeçalho de todas as páginas
export default function HelpButton({ onPress, style }: HelpButtonProps) {
  return (
    <TouchableOpacity
      style={[styles.button, style]}
      onPress={onPress ?? (() => router.push("/ajuda"))}
      activeOpacity={0.7}
    >
      <Text style={styles.text}>Ajuda</Text>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  button: {
    backgroundColor: "#F3DCD5",
    borderWidth: 1.5,
    borderColor: "#C0533A",
    borderRadius: 20,
    paddingVertical: 6,
    paddingHorizontal: 10,
  },

  text: {
    color: "#C0533A",
    fontSize: 14,
    fontWeight: "bold",
  },
});
