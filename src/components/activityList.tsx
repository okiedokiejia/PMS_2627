import { ScrollView, Text, StyleSheet } from "react-native";
import { router } from "expo-router";
import ActivityCard from "./activityCard";
import { ACTIVITIES } from "../lib/activities";

// Lista de atividades de relaxamento (separador "Atividades" da Conversa)
export default function ActivityList() {
  return (
    <ScrollView
      contentContainerStyle={styles.container}
      showsVerticalScrollIndicator={false}
    >
      <Text style={styles.intro}>
        Escolhe uma atividade para fazeres uma pausa. São curtas e podes
        fazê-las em qualquer sítio.
      </Text>

      {ACTIVITIES.map((activity) => (
        <ActivityCard
          key={activity.id}
          activity={activity}
          onPress={() => router.push(`/activity/${activity.id}`)}
        />
      ))}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    paddingHorizontal: 25,
    paddingTop: 5,
    paddingBottom: 30,
  },

  intro: {
    fontSize: 14,
    color: "#555555",
    lineHeight: 21,
    marginBottom: 16,
  },
});
