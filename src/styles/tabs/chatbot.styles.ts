import { StyleSheet, Platform } from "react-native";

export const styles = StyleSheet.create({
  flex: {
    flex: 1,
  },
  safeArea: {
    flex: 1,
    backgroundColor: "#FFFFFF",
  },
  // Igual ao cabeçalho das outras páginas
  pageHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingHorizontal: 25,
    paddingTop: 20,
    paddingBottom: 15,
    backgroundColor: "#FFFFFF",
  },
  modeSelector: {
    paddingHorizontal: 25,
    paddingBottom: 12,
    backgroundColor: "#FFFFFF",
  },
  header: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: 18,
    paddingVertical: 14,
    borderBottomWidth: 1,
    borderBottomColor: "#E5E5E5",
    backgroundColor: "#FFFFFF",
  },
  headerLeft: {
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
  },
  headerDot: {
    width: 10,
    height: 10,
    borderRadius: 5,
    backgroundColor: "#5886D2",
  },
  headerTitle: {
    fontSize: 17,
    fontWeight: "600",
    color: "#2B332F",
    letterSpacing: -0.2,
  },
  headerSubtitle: {
    fontSize: 12,
    color: "#6E7873",
    marginTop: 1,
  },
  resetButton: {
    flexDirection: "row",
    alignItems: "center",
    gap: 5,
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 16,
    backgroundColor: "#E3EBF8",
  },
  resetText: {
    fontSize: 12,
    fontWeight: "500",
    color: "#5886D2",
  },

  /* Welcome / Empty State */
  emptyContainer: {
    flexGrow: 1,
    justifyContent: "center",
    alignItems: "center",
    paddingHorizontal: 22,
    paddingVertical: 28,
  },
  welcomeIconCircle: {
    width: 62,
    height: 62,
    borderRadius: 31,
    backgroundColor: "#E3EBF8",
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 18,
  },
  welcomeTitle: {
    fontSize: 22,
    fontWeight: "600",
    color: "#5886D2",
    textAlign: "center",
    lineHeight: 29,
  },
  welcomeSubtitle: {
    fontSize: 14,
    color: "#000000",
    textAlign: "center",
    lineHeight: 21,
    marginTop: 8,
    maxWidth: 320,
  },
  promptsLabel: {
    fontSize: 12,
    fontWeight: "600",
    color: "#7E8782",
    textTransform: "uppercase",
    letterSpacing: 0.7,
    marginTop: 28,
    marginBottom: 12,
  },
  promptsGrid: {
    width: "100%",
    gap: 10,
  },
  promptCard: {
    backgroundColor: "#F7F8FA",
    borderRadius: 16,
    padding: 14,
    borderWidth: 1,
    borderColor: "#E5E5E5",
  },
  promptCardTitle: {
    fontSize: 13,
    fontWeight: "600",
    color: "#5886D2",
    marginBottom: 3,
  },
  promptCardText: {
    fontSize: 13,
    color: "#000000",
    lineHeight: 18,
  },
  privacyGateContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    paddingHorizontal: 25,
    paddingVertical: 30,
  },
  privacyGateButton: {
    backgroundColor: "#5886D2",
    borderRadius: 24,
    paddingVertical: 14,
    paddingHorizontal: 28,
    marginTop: 18,
    marginBottom: 12,
  },
  privacyGateButtonText: {
    color: "#FFFFFF",
    fontSize: 15,
    fontWeight: "600",
  },

  /* Chat List & Bubbles */
  chatList: {
    paddingHorizontal: 16,
    paddingTop: 16,
    paddingBottom: 12,
    gap: 14,
  },
  messageRow: {
    flexDirection: "row",
    alignItems: "flex-end",
    gap: 8,
  },
  userRow: {
    justifyContent: "flex-end",
  },
  modelRow: {
    justifyContent: "flex-start",
  },
  botAvatar: {
    width: 30,
    height: 30,
    marginBottom: 2,
  },
  bubble: {
    maxWidth: "80%",
    borderRadius: 20,
    paddingHorizontal: 15,
    paddingVertical: 11,
  },
  userBubble: {
    backgroundColor: "#5886D2",
    borderBottomRightRadius: 6,
  },
  modelBubble: {
    backgroundColor: "#E3EBF8",
    borderBottomLeftRadius: 6,
  },
  bubbleText: {
    fontSize: 15,
    lineHeight: 22,
  },
  userText: {
    color: "#FFFFFF",
  },
  modelText: {
    color: "#2B332F",
  },
  timeText: {
    fontSize: 10,
    marginTop: 5,
    alignSelf: "flex-end",
  },
  userTime: {
    color: "rgba(255, 255, 255, 0.75)",
  },
  modelTime: {
    color: "#8E9691",
  },

  /* Loading */
  loadingRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
    marginTop: 6,
  },
  loadingBubble: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
    backgroundColor: "#E3EBF8",
    borderRadius: 18,
    paddingHorizontal: 14,
    paddingVertical: 10,
  },
  loadingText: {
    fontSize: 13,
    color: "#6E7873",
    fontStyle: "italic",
  },

  /* Error */
  errorBanner: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
    marginHorizontal: 16,
    marginBottom: 8,
    paddingHorizontal: 12,
    paddingVertical: 10,
    borderRadius: 12,
    backgroundColor: "#F9ECEC",
    borderWidth: 1,
    borderColor: "#E8C7C7",
  },
  errorText: {
    flex: 1,
    fontSize: 13,
    color: "#8C3B3B",
  },

  /* Composer */
  composerWrapper: {
    paddingHorizontal: 14,
    paddingTop: 10,
    paddingBottom: 8,
    backgroundColor: "#FFFFFF",
    borderTopWidth: 1,
    borderTopColor: "#E5E5E5",
  },
  composerCard: {
    flexDirection: "row",
    alignItems: "flex-end",
    backgroundColor: "#F7F8FA",
    borderRadius: 24,
    borderWidth: 1,
    borderColor: "#E5E5E5",
    paddingLeft: 16,
    paddingRight: 6,
    paddingVertical: 6,
    gap: 8,
  },
  input: {
    flex: 1,
    fontSize: 15,
    color: "#2B332F",
    maxHeight: 110,
    paddingTop: 6,
    paddingBottom: 6,
  },
  sendButton: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: "#5886D2",
    alignItems: "center",
    justifyContent: "center",
  },
  sendButtonDisabled: {
    backgroundColor: "#B9C9E6",
  },
  disclaimer: {
    fontSize: 11,
    color: "#8A928D",
    textAlign: "center",
    marginTop: 7,
  },
});
