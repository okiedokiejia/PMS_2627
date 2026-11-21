import { View, Text, StyleSheet } from "react-native";

type HabitBarProps = {
  label: string;
  percentage: number | null;
};

export default function HabitBar({ label, percentage }: HabitBarProps) {
  return (
    <View style={styles.container}>
      {/* NOME E PERCENTAGEM */}
      <View style={styles.header}>
        <Text style={styles.label}>{label}</Text>
        <Text style={styles.value}>
          {percentage === null ? "Sem respostas" : `${percentage}%`}
        </Text>
      </View>

      {/* BARRA */}
      <View style={styles.track}>
        <View style={[styles.fill, { width: `${percentage ?? 0}%` }]} />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    marginBottom: 14,
  },

  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 6,
  },

  label: {
    fontSize: 14,
    color: "#333333",
  },

  value: {
    fontSize: 14,
    fontWeight: "bold",
    color: "#5886D2",
  },

  track: {
    height: 10,
    borderRadius: 5,
    backgroundColor: "#ECEEF2",
    overflow: "hidden",
  },

  fill: {
    height: "100%",
    borderRadius: 5,
    backgroundColor: "#5886D2",
  },
});
