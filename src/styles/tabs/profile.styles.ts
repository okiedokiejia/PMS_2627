
import { StyleSheet } from "react-native";

export const styles = StyleSheet.create({
  screen: {
    flex: 1,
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

  profileButton: {
    width: 36,
    height: 36,
    alignItems: "center",
    justifyContent: "center",
  },

  // Conteúdo
  container: {
    flexGrow: 1,
    paddingHorizontal: 25,
    paddingTop: 10,
  },

  userInfo: {
    alignItems: "center",
    marginBottom: 22,
  },

  avatar: {
    width: 90,
    height: 90,
    borderRadius: 45,
    borderWidth: 2,
    borderColor: "#5886D2",
    backgroundColor: "#E3EBF8",
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 12,
    overflow: "hidden",
  },

  avatarEmpty: {
    borderWidth: 0,
    backgroundColor: "transparent",
  },

  avatarImage: {
    width: "100%",
    height: "100%",
    borderRadius: 45,
  },

  name: {
    fontSize: 22,
    fontWeight: "bold",
    color: "#5886D2",
    marginBottom: 4,
  },

  email: {
    fontSize: 14,
    color: "#777777",
  },

  menu: {
    gap: 12,
  },

  menuItem: {
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
    backgroundColor: "#FFFFFF",
    borderWidth: 1,
    borderColor: "#E5E5E5",
    borderRadius: 12,
    paddingVertical: 11,
    paddingHorizontal: 14,
    shadowColor: "#000000",
    shadowOpacity: 0.05,
    shadowRadius: 4,
    shadowOffset: { width: 0, height: 2 },
    elevation: 1,
  },

  menuLabel: {
    flex: 1,
    fontSize: 15,
    color: "#333333",
  },

  privacyCard: {
    marginTop: 12,
    borderWidth: 1,
    borderColor: "#E5E5E5",
    borderRadius: 15,
    padding: 16,
    backgroundColor: "#FFFFFF",
  },

  privacyHeader: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
  },

  privacyIcon: {
    width: 42,
    height: 42,
    borderRadius: 21,
    backgroundColor: "#E3EBF8",
    alignItems: "center",
    justifyContent: "center",
  },

  privacyTextContainer: {
    flex: 1,
  },

  privacyTitle: {
    fontSize: 15,
    fontWeight: "600",
    color: "#333333",
  },

  privacyStatus: {
    fontSize: 13,
    color: "#777777",
    marginTop: 2,
  },

  acceptPrivacyButton: {
    backgroundColor: "#5886D2",
    borderRadius: 20,
    paddingVertical: 9,
    paddingHorizontal: 18,
    alignItems: "center",
    marginTop: 12,
    alignSelf: "center",
  },

  acceptPrivacyButtonText: {
    color: "#FFFFFF",
    fontSize: 14,
    fontWeight: "600",
  },

  spacer: {
    flex: 1,
    minHeight: 20,
  },

  logoutButton: {
    backgroundColor: "#5886D2",
    paddingVertical: 16,
    borderRadius: 30,
    alignItems: "center",
    marginBottom: 12,
  },

  deleteButton: {
    backgroundColor: "#E8663D",
    paddingVertical: 16,
    borderRadius: 30,
    alignItems: "center",
  },

  buttonText: {
    color: "#FFFFFF",
    fontSize: 16,
    fontWeight: "bold",
  },
});
