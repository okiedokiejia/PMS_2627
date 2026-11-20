import { StyleSheet } from "react-native";

export const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: "#FFFFFF",
  },

  container: {
    flexGrow: 1,
    paddingHorizontal: 25,
    paddingTop: 115,
    paddingBottom: 40,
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

  userInfo: {
    alignItems: "center",
    marginBottom: 30,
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
    gap: 14,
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
    minHeight: 40,
  },

  logoutButton: {
    backgroundColor: "#5886D2",
    padding: 15,
    borderRadius: 30,
    alignItems: "center",
    marginBottom: 12,
  },

  deleteButton: {
    backgroundColor: "#E8663D",
    padding: 15,
    borderRadius: 30,
    alignItems: "center",
  },

  buttonText: {
    color: "#FFFFFF",
    fontSize: 16,
    fontWeight: "bold",
  },
});
