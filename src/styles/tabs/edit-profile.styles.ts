
import { StyleSheet } from "react-native";

export const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: "#FFFFFF",
  },

  loadingContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#FFFFFF",
  },

  backButton: {
    position: "absolute",
    top: 55,
    left: 15,
    zIndex: 1,
    padding: 10,
  },

  backTitle: {
    position: "absolute",
    top: 68,
    left: 65,
    zIndex: 1,
    fontSize: 17,
    fontWeight: "600",
    color: "#000000",
  },

  container: {
    flexGrow: 1,
    paddingHorizontal: 25,
    paddingTop: 125,
    paddingBottom: 40,
  },

  avatarSection: {
    alignItems: "center",
    marginBottom: 40,
  },

  avatar: {
    width: 110,
    height: 110,
    borderRadius: 55,
    borderWidth: 2,
    borderColor: "#5886D2",
    backgroundColor: "#E3EBF8",
    justifyContent: "center",
    alignItems: "center",
    overflow: "hidden",
  },

  avatarImage: {
    width: "100%",
    height: "100%",
  },

  photoButton: {
    flexDirection: "row",
    alignItems: "center",
    gap: 7,
    marginTop: 12,
    padding: 8,
  },

  photoButtonText: {
    fontSize: 14,
    fontWeight: "600",
    color: "#5886D2",
  },

  inputSection: {
    marginBottom: 24,
  },

  label: {
    fontSize: 15,
    fontWeight: "600",
    color: "#333333",
    marginBottom: 9,
  },

  input: {
    height: 52,
    borderWidth: 1,
    borderColor: "#E5E5E5",
    borderRadius: 12,
    paddingHorizontal: 15,
    fontSize: 15,
    color: "#333333",
    backgroundColor: "#FFFFFF",
  },

  disabledInput: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    backgroundColor: "#F3F3F3",
  },

  emailText: {
    fontSize: 15,
    color: "#888888",
  },

  helperText: {
    fontSize: 12,
    color: "#999999",
    marginTop: 7,
  },

  saveButton: {
    backgroundColor: "#5886D2",
    padding: 16,
    borderRadius: 30,
    alignItems: "center",
    marginTop: 15,
  },

  saveButtonText: {
    color: "#FFFFFF",
    fontSize: 16,
    fontWeight: "bold",
  },
});
