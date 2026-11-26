import { StyleSheet } from "react-native";

export const styles = StyleSheet.create({
  loadingContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#FFFFFF",
  },

  savedContainer: {
    flex: 1,
    padding: 25,
    paddingTop: 60,
    backgroundColor: "#FFFFFF",
  },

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
    marginBottom: 6,
  },

  title: {
    fontSize: 24,
    fontWeight: "bold",
    color: "#000000",
  },

  date: {
    fontSize: 13,
    color: "#777777",
    marginBottom: 20,
  },

  alreadyLogged: {
    fontSize: 13,
    color: "#5886D2",
    backgroundColor: "#E3EBF8",
    borderRadius: 10,
    padding: 12,
    marginBottom: 15,
  },

  question: {
    fontSize: 17,
    fontWeight: "bold",
    color: "#000000",
    marginTop: 20,
    marginBottom: 15,
  },

  noteInput: {
    minHeight: 90,
    borderWidth: 1,
    borderColor: "#DDD",
    borderRadius: 10,
    padding: 12,
    fontSize: 15,
  },

  noteCounter: {
    alignSelf: "flex-end",
    fontSize: 12,
    color: "#999999",
    marginTop: 6,
  },

  button: {
    width: "100%",
    backgroundColor: "#5886D2",
    paddingVertical: 16,
    borderRadius: 30,
    alignItems: "center",
    marginTop: 10,
  },

  buttonDisabled: {
    opacity: 0.45,
  },

  buttonText: {
    color: "#FFFFFF",
    fontSize: 16,
    fontWeight: "bold",
  },

  hint: {
    fontSize: 13,
    color: "#777777",
    textAlign: "center",
    marginTop: 10,
  },
});
