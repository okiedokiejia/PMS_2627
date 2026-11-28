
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

  avatarImage: {
    width: "100%",
    height: "100%",
    borderRadius: 45,
  },

  avatarText: {
    fontSize: 30,
    fontWeight: "bold",
    color: "#5886D2",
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
    gap: 12,
    backgroundColor: "#FFFFFF",
    borderWidth: 1,
    borderColor: "#E5E5E5",
    borderRadius: 15,
    paddingVertical: 16,
    paddingHorizontal: 18,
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
