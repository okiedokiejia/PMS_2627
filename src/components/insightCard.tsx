import { View, Text, StyleSheet } from "react-native";
import { Ionicons } from "@react-native-vector-icons/ionicons";

type InsightCardProps = {
  title: string;
  insights: string[];
  emptyMessage: string;
};

export default function InsightCard({
  title,
  insights,
  emptyMessage,
}: InsightCardProps) {
  return (
    <View style={styles.card}>
      {/* TÍTULO */}
      <View style={styles.header}>
        <Ionicons name="git-network-outline" size={22} color="#5886D2" />
        <Text style={styles.title}>{title}</Text>
      </View>

      {/* PADRÕES (OU MENSAGEM QUANDO NÃO HÁ) */}
      {insights.length === 0 ? (
        <Text style={styles.empty}>{emptyMessage}</Text>
      ) : (
        insights.map((insight) => (
          <View key={insight} style={styles.insightRow}>
            <View style={styles.bullet} />
            <Text style={styles.insight}>{insight}</Text>
          </View>
        ))
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: "#FFFFFF",
    borderWidth: 1,
    borderColor: "#E5E5E5",
    borderRadius: 20,
    padding: 18,
    marginBottom: 15,
    shadowColor: "#000000",
    shadowOpacity: 0.06,
    shadowRadius: 6,
    shadowOffset: { width: 0, height: 2 },
    elevation: 2,
  },

  header: {
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
    marginBottom: 12,
  },

  title: {
    fontSize: 17,
    fontWeight: "bold",
    color: "#000000",
  },

  insightRow: {
    flexDirection: "row",
    alignItems: "flex-start",
    gap: 10,
    marginBottom: 8,
  },

  bullet: {
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: "#5886D2",
    marginTop: 8,
  },

  insight: {
    flex: 1,
    fontSize: 14,
    color: "#333333",
    lineHeight: 21,
  },

  empty: {
    fontSize: 14,
    color: "#777777",
    lineHeight: 21,
  },
});
