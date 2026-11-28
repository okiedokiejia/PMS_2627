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

  hero: {
    height: 140,
    borderRadius: 16,
    backgroundColor: "#E3EBF8",
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 18,
  },

  tag: {
    alignSelf: "flex-start",
    borderWidth: 1,
    borderColor: "#E5E5E5",
    borderRadius: 20,
    paddingVertical: 6,
    paddingHorizontal: 14,
    marginBottom: 16,
  },

  tagText: {
    fontSize: 13,
    color: "#333333",
  },

  title: {
    fontSize: 22,
    fontWeight: "bold",
    color: "#000000",
    marginBottom: 12,
  },

  description: {
    fontSize: 15,
    lineHeight: 23,
    color: "#555555",
    marginBottom: 20,
  },

  details: {
    borderTopWidth: 1,
    borderTopColor: "#ECECEC",
  },

  detailRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    gap: 16,
    paddingVertical: 14,
    borderBottomWidth: 1,
    borderBottomColor: "#ECECEC",
  },

  detailLabel: {
    fontSize: 14,
    color: "#888888",
  },

  detailValue: {
    flex: 1,
    fontSize: 14,
    color: "#333333",
    textAlign: "right",
  },

  phoneList: {
    alignItems: "flex-end",
    gap: 8,
  },

  phoneValue: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
  },

  phoneText: {
    fontSize: 14,
    fontWeight: "bold",
    color: "#5886D2",
  },

  spacer: {
    flex: 1,
    minHeight: 30,
  },

  buttons: {
    gap: 12,
  },

  button: {
    backgroundColor: "#5886D2",
    paddingVertical: 16,
    borderRadius: 30,
    alignItems: "center",
  },

  buttonText: {
    color: "#FFFFFF",
    fontSize: 16,
    fontWeight: "bold",
  },

  secondaryButton: {
    flexDirection: "row",
    justifyContent: "center",
    gap: 8,
    backgroundColor: "#FFFFFF",
    borderWidth: 1.5,
    borderColor: "#5886D2",
    paddingVertical: 16,
    borderRadius: 30,
    alignItems: "center",
  },

  secondaryButtonText: {
    color: "#5886D2",
    fontSize: 16,
    fontWeight: "bold",
  },

  disabled: {
    opacity: 0.6,
  },

  centered: {
    alignItems: "center",
    paddingVertical: 60,
    gap: 15,
  },

  emptyText: {
    fontSize: 15,
    lineHeight: 22,
    color: "#666666",
    textAlign: "center",
  },
});
