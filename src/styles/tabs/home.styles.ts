import { StyleSheet } from "react-native";

export const styles = StyleSheet.create({
  container: {
    flexGrow: 1,
    padding: 25,
    paddingTop: 60,
    backgroundColor: "#FFFFFF",
  },

  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 30,
  },

  date: {
    fontSize: 13,
    color: "#777777",
    marginBottom: 4,
  },

  greeting: {
    fontSize: 24,
    fontWeight: "bold",
    color: "#000000",
  },

  section: {
    marginBottom: 30,
  },

  sectionTitle: {
    fontSize: 17,
    fontWeight: "bold",
    color: "#000000",
    marginBottom: 15,
  },

  actionsRow: {
    flexDirection: "row",
    gap: 12,
  },
});
