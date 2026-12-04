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

  // Cabeçalho fixo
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
    marginLeft: -8,
    marginRight: 3,
  },

  backTitle: {
    flex: 1,
    marginRight: 12,
  },

  helpButton: {
    marginRight: 10,
  },

  // Conteúdo
  container: {
    flexGrow: 1,
    paddingHorizontal: 25,
    paddingTop: 20,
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

  avatarEmpty: {
    borderWidth: 0,
    backgroundColor: "transparent",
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

  removePhotoButton: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 7,
    marginTop: 2,
    padding: 8,
  },

  removePhotoButtonText: {
    fontSize: 13,
    fontWeight: "600",
    color: "#E8663D",
  },

  photoButtonDisabled: {
    opacity: 0.5,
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
    paddingVertical: 16,
    borderRadius: 30,
    alignItems: "center",
    marginTop: 15,
  },

  saveButtonDisabled: {
    opacity: 0.65,
  },

  saveButtonText: {
    color: "#FFFFFF",
    fontSize: 16,
    fontWeight: "bold",
  },

  privacyNotice: {
    flexDirection: "row",
    alignItems: "flex-start",
    backgroundColor: "#F0F5FC",
    padding: 12,
    borderRadius: 12,
    gap: 8,
    marginBottom: 20,
  },

  privacyContent: {
    flex: 1,
  },

  privacyNoticeText: {
    fontSize: 12,
    color: "#666666",
    lineHeight: 18,
  },
});
