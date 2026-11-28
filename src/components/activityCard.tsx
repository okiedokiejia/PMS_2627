import { View, Text, TouchableOpacity, StyleSheet } from "react-native";
import { Ionicons } from "@react-native-vector-icons/ionicons";
import type { Activity } from "../lib/activities";

type ActivityCardProps = {
  activity: Activity;
  onPress: () => void;
};

export default function ActivityCard({ activity, onPress }: ActivityCardProps) {
  return (
    <TouchableOpacity style={styles.card} onPress={onPress} activeOpacity={0.7}>
      {/* ÍCONE */}
      <View
        style={[
          styles.iconCircle,
          { backgroundColor: activity.backgroundColor },
        ]}
      >
        <Ionicons name={activity.icon} size={26} color={activity.color} />
      </View>

      {/* TEXTO */}
      <View style={styles.texts}>
        <Text style={styles.meta}>
          {activity.category} · {activity.durationLabel}
        </Text>
        <Text style={styles.title}>{activity.title}</Text>
        <Text style={styles.description}>{activity.description}</Text>
      </View>

      <Ionicons name="arrow-forward" size={22} color="#777777" />
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  card: {
    flexDirection: "row",
    alignItems: "center",
    gap: 14,
    backgroundColor: "#FFFFFF",
    borderWidth: 1,
    borderColor: "#E5E5E5",
    borderRadius: 18,
    padding: 16,
    marginBottom: 12,
    shadowColor: "#000000",
    shadowOpacity: 0.06,
    shadowRadius: 6,
    shadowOffset: { width: 0, height: 2 },
    elevation: 2,
  },

  iconCircle: {
    width: 50,
    height: 50,
    borderRadius: 25,
    justifyContent: "center",
    alignItems: "center",
  },

  texts: {
    flex: 1,
  },

  meta: {
    fontSize: 12,
    color: "#777777",
    marginBottom: 2,
  },

  title: {
    fontSize: 16,
    fontWeight: "bold",
    color: "#000000",
    marginBottom: 4,
  },

  description: {
    fontSize: 13,
    color: "#555555",
    lineHeight: 19,
  },
});
