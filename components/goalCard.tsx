import { View, Text, TouchableOpacity, StyleSheet } from "react-native";
import { Ionicons } from "@react-native-vector-icons/ionicons";

type GoalCardProps = {
  goal: string;
  completed: number;
  total: number;
  onPress?: () => void;
};

export default function GoalCard({
  goal,
  completed,
  total,
  onPress,
}: GoalCardProps) {
  return (
    <TouchableOpacity style={styles.card} onPress={onPress} activeOpacity={0.7}>
      {/* ÍCONE */}
      <Ionicons name="analytics-outline" size={24} color="#5886D2" />

      {/* META */}
      <View style={styles.textContainer}>
        <Text style={styles.label}>Meta de hoje</Text>
        <Text style={styles.goal}>{goal}</Text>
      </View>

      {/* PROGRESSO */}
      <Text style={styles.progress}>
        {completed}/{total}
      </Text>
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

  goal: {
    fontSize: 15,
    fontWeight: "bold",
    color: "#000000",
  },

  progress: {
    fontSize: 15,
    fontWeight: "bold",
    color: "#5886D2",
  },
});
