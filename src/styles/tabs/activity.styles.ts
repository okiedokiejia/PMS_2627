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
    marginBottom: 25,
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

  notFound: {
    fontSize: 15,
    color: "#777777",
    textAlign: "center",
    marginTop: 40,
  },
});
