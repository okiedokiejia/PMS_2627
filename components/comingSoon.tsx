import { View, Text, StyleSheet } from "react-native";
import { Ionicons } from "@react-native-vector-icons/ionicons";
import HeaderActions from "./headerActions";

type ComingSoonProps = {
  title: string;
};

// Ecrã provisório para páginas que ainda não foram implementadas. Serve apenas para orientar e testar o frontend
export default function ComingSoon({ title }: ComingSoonProps) {
  return (
    <View style={styles.container}>
      {/* CABEÇALHO */}
      <View style={styles.header}>
        <Text style={styles.title}>{title}</Text>
        <HeaderActions />
      </View>

      {/* MENSAGEM */}
      <View style={styles.content}>
        <Ionicons name="construct-outline" size={48} color="#5886D2" />
        <Text style={styles.message}>Esta página ainda falta fazer.</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 25,
    paddingTop: 60,
    backgroundColor: "#FFFFFF",
  },

  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },

  title: {
    fontSize: 24,
    fontWeight: "bold",
    color: "#000000",
  },

  content: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    gap: 12,
  },

  message: {
    fontSize: 15,
    color: "#777777",
  },
});
