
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

  header: {
    height: 110,
    paddingTop: 45,
    paddingHorizontal: 15,
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#FFFFFF",
  },

  backButton: {
    padding: 7,
    marginRight: 8,
  },

  backTitle: {
    flex: 1,
    fontSize: 17,
    fontWeight: "600",
    color: "#000000",
  },

  helpButton: {
    marginRight: 10,
  },

  container: {
    flexGrow: 1,
    paddingHorizontal: 22,
    paddingTop: 15,
    paddingBottom: 40,
  },

  description: {
    fontSize: 14,
    color: "#777777",
    lineHeight: 21,
    marginBottom: 25,
  },

  mainOption: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#F3F6FC",
    borderRadius: 14,
    padding: 17,
    marginBottom: 28,
  },

  mainOptionTitle: {
    fontSize: 16,
    fontWeight: "700",
    color: "#333333",
    marginBottom: 5,
  },

  sectionTitle: {
    fontSize: 16,
    fontWeight: "700",
    color: "#333333",
    marginBottom: 12,
  },

  optionsCard: {
    backgroundColor: "#FFFFFF",
    borderWidth: 1,
    borderColor: "#EAEAEA",
    borderRadius: 14,
    paddingHorizontal: 16,
    marginBottom: 28,
  },

  option: {
    flexDirection: "row",
    alignItems: "center",
    paddingVertical: 17,
  },

  optionTextContainer: {
    flex: 1,
    paddingRight: 12,
  },

  optionTitle: {
    fontSize: 14,
    fontWeight: "600",
    color: "#333333",
    marginBottom: 5,
  },

  optionDescription: {
    fontSize: 12,
    color: "#888888",
    lineHeight: 18,
  },

  separator: {
    height: 1,
    backgroundColor: "#EEEEEE",
  },

  timeCard: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#FFFFFF",
    borderWidth: 1,
    borderColor: "#EAEAEA",
    borderRadius: 14,
    padding: 16,
    marginBottom: 30,
  },

  timeTextContainer: {
    flex: 1,
    paddingRight: 10,
  },

  timeInputContainer: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#F3F6FC",
    borderRadius: 10,
    paddingHorizontal: 10,
  },

  timeInput: {
    width: 58,
    height: 42,
    fontSize: 15,
    fontWeight: "600",
    color: "#333333",
    textAlign: "center",
  },

  disabledOption: {
    opacity: 0.5,
  },

  saveButton: {
    backgroundColor: "#5886D2",
    paddingVertical: 16,
    borderRadius: 30,
    alignItems: "center",
    marginTop: 5,
  },

  saveButtonDisabled: {
    opacity: 0.65,
  },

  saveButtonText: {
    color: "#FFFFFF",
    fontSize: 16,
    fontWeight: "bold",
  },
});
