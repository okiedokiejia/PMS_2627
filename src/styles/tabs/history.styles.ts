import { StyleSheet } from "react-native";

export const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: "#FFFFFF",
  },

  container: {
    flexGrow: 1,
    paddingHorizontal: 25,
    paddingTop: 60,
    paddingBottom: 40,
  },

  header: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 20,
  },

  backButton: {
    paddingRight: 10,
    paddingVertical: 5,
  },

  title: {
    flex: 1,
    fontSize: 22,
    fontWeight: "bold",
    color: "#000000",
  },

  periodSelector: {
    marginBottom: 20,
  },

  countText: {
    fontSize: 13,
    color: "#777777",
    marginBottom: 12,
  },

  centered: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    gap: 15,
    paddingVertical: 40,
  },

  emptyText: {
    fontSize: 15,
    color: "#777777",
    textAlign: "center",
    lineHeight: 22,
  },

  button: {
    backgroundColor: "#5886D2",
    paddingVertical: 14,
    paddingHorizontal: 30,
    borderRadius: 30,
    marginTop: 5,
  },

  buttonText: {
    color: "#FFFFFF",
    fontSize: 16,
    fontWeight: "bold",
  },
});
