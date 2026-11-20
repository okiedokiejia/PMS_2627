// Cartões de resumo
import { View, Text, StyleSheet } from "react-native";

type StatCardProps = {
  label: string;
  value: string;
  color: string;
  backgroundColor: string;
};

export default function StatCard({
  label,
  value,
  color,
  backgroundColor,
}: StatCardProps) {
  return (
    <View style={[styles.card, { backgroundColor }]}>
      <Text style={styles.label}>{label}</Text>
      <Text style={[styles.value, { color }]}>{value}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    flex: 1,
    borderRadius: 18,
    padding: 14,
    minHeight: 95,
    justifyContent: "space-between",
  },

  label: {
    fontSize: 13,
    color: "#333333",
  },

  value: {
    fontSize: 26,
    fontWeight: "bold",
  },
});
