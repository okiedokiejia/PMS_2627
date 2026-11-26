
import { StyleSheet } from "react-native";

export const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: "#FFFFFF",
  },

  // Cabeçalho fixo
  header: {
    position: "absolute",
    top: 55,
    left: 15,
    right: 15,
    zIndex: 10,
    flexDirection: "row",
    alignItems: "center",
    height: 45,
  },

  backButton: {
    padding: 7,
    marginRight: 8,
  },

  headerTitle: {
    flex: 1,
    fontSize: 21,
    fontWeight: "700",
    color: "#222222",
  },

  helpButton: {
    backgroundColor: "#FCE9E7",
    borderWidth: 1,
    borderColor: "#E8A49D",
    borderRadius: 20,
    paddingVertical: 7,
    paddingHorizontal: 15,
    marginRight: 10,
  },

  helpButtonText: {
    fontSize: 13,
    fontWeight: "600",
    color: "#C66F68",
  },

  profileButton: {
    alignItems: "center",
    justifyContent: "center",
  },

  // Conteúdo
  container: {
    flexGrow: 1,
    paddingHorizontal: 22,
    paddingTop: 125,
    paddingBottom: 125,
  },

  introText: {
    fontSize: 14,
    lineHeight: 22,
    color: "#777777",
    textAlign: "center",
    marginBottom: 28,
  },

  goalsList: {
    gap: 13,
  },

  goalCard: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#FFFFFF",
    borderWidth: 1,
    borderColor: "#E3E5E8",
    borderRadius: 13,
    paddingVertical: 17,
    paddingHorizontal: 16,
    minHeight: 65,
  },

  goalCardSelected: {
    backgroundColor: "#EEF3FA",
    borderColor: "#5886D2",
  },

  checkbox: {
    width: 23,
    height: 23,
    borderRadius: 5,
    borderWidth: 1.5,
    borderColor: "#C7CBD1",
    backgroundColor: "#FFFFFF",
    alignItems: "center",
    justifyContent: "center",
    marginRight: 13,
  },

  checkboxSelected: {
    backgroundColor: "#5886D2",
    borderColor: "#5886D2",
  },

  goalText: {
    flex: 1,
    fontSize: 14,
    lineHeight: 21,
    color: "#444444",
  },

  goalTextSelected: {
    color: "#304B70",
    fontWeight: "600",
  },

  selectionCount: {
    fontSize: 13,
    color: "#777777",
    marginTop: 20,
  },

  // Carregamento e erros
  centered: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    padding: 30,
    marginTop: 30,
  },

  errorText: {
    fontSize: 14,
    color: "#777777",
    textAlign: "center",
    marginTop: 12,
  },

  retryButton: {
    backgroundColor: "#5886D2",
    borderRadius: 10,
    paddingVertical: 11,
    paddingHorizontal: 20,
    marginTop: 15,
  },

  retryButtonText: {
    color: "#FFFFFF",
    fontWeight: "600",
    fontSize: 14,
  },

  // Botão inferior fixo
  footer: {
    position: "absolute",
    bottom: 0,
    left: 0,
    right: 0,
    backgroundColor: "#FFFFFF",
    paddingHorizontal: 22,
    paddingTop: 15,
    paddingBottom: 30,
    borderTopWidth: 1,
    borderTopColor: "#F0F0F0",
  },

  saveButton: {
    backgroundColor: "#5886D2",
    borderRadius: 13,
    paddingVertical: 16,
    alignItems: "center",
    justifyContent: "center",
  },

  saveButtonDisabled: {
    opacity: 0.65,
  },

  saveButtonText: {
    color: "#FFFFFF",
    fontSize: 15,
    fontWeight: "700",
  },
});
