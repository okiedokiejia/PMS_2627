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
    marginLeft: -11,
    paddingRight: 10,
    paddingVertical: 5,
  },

  title: {
    flex: 1,
    marginRight: 12,
  },

  notFound: {
    fontSize: 15,
    color: "#777777",
    textAlign: "center",
    marginTop: 40,
  },
});
