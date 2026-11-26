
import { StyleSheet } from "react-native";

export const styles = StyleSheet.create({
  screen: {
    flex: 1,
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
    padding: 10,
  },

  backTitle: {
    fontSize: 17,
    fontWeight: "600",
    color: "#000000",
    marginLeft: 10,
  },

  scrollView: {
    flex: 1,
  },

  container: {
    flexGrow: 1,
    paddingHorizontal: 25,
    paddingTop: 20,
    paddingBottom: 40,
  },

  intro: {
    backgroundColor: "#F0F5FC",
    borderRadius: 16,
    padding: 20,
    alignItems: "center",
    marginBottom: 28,
  },

  introIcon: {
    width: 55,
    height: 55,
    borderRadius: 28,
    backgroundColor: "#FFFFFF",
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 12,
  },

  introTitle: {
    fontSize: 18,
    fontWeight: "700",
    color: "#25344A",
    textAlign: "center",
    marginBottom: 8,
  },

  introText: {
    fontSize: 14,
    lineHeight: 21,
    color: "#596779",
    textAlign: "center",
  },

  sectionHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 14,
  },

  sectionTitle: {
    fontSize: 18,
    fontWeight: "700",
    color: "#222222",
  },

  periodLabel: {
    fontSize: 12,
    color: "#777777",
  },

  goalCard: {
    backgroundColor: "#FFFFFF",
    borderWidth: 1,
    borderColor: "#E8E8E8",
    borderRadius: 14,
    padding: 16,
    marginBottom: 15,
  },

  goalHeader: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 18,
  },

  goalIcon: {
    width: 48,
    height: 48,
    borderRadius: 13,
    alignItems: "center",
    justifyContent: "center",
    marginRight: 12,
  },

  goalInfo: {
    flex: 1,
  },

  goalTitle: {
    fontSize: 15,
    fontWeight: "700",
    color: "#222222",
    marginBottom: 4,
  },

  goalDescription: {
    fontSize: 13,
    lineHeight: 18,
    color: "#777777",
  },

  progressInfo: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 8,
  },

  progressText: {
    fontSize: 13,
    color: "#555555",
  },

  progressPercentage: {
    fontSize: 13,
    fontWeight: "700",
    color: "#333333",
  },

  progressBackground: {
    height: 9,
    backgroundColor: "#EEEEEE",
    borderRadius: 10,
    overflow: "hidden",
  },

  progressFill: {
    height: "100%",
    borderRadius: 10,
  },

  goalFooter: {
    flexDirection: "row",
    alignItems: "center",
    marginTop: 12,
    gap: 6,
  },

  goalFooterText: {
    fontSize: 12,
    color: "#777777",
  },

  completedText: {
    color: "#4E8A2E",
    fontWeight: "600",
  },

  centered: {
    alignItems: "center",
    justifyContent: "center",
    padding: 30,
  },

  emptyCard: {
    backgroundColor: "#F7F9FC",
    borderRadius: 14,
    padding: 20,
    alignItems: "center",
    marginTop: 5,
  },

  emptyTitle: {
    fontSize: 16,
    fontWeight: "700",
    color: "#333333",
    textAlign: "center",
    marginTop: 12,
    marginBottom: 8,
  },

  emptyText: {
    fontSize: 14,
    lineHeight: 21,
    color: "#777777",
    textAlign: "center",
    marginTop: 8,
  },

  registerButton: {
    backgroundColor: "#5886D2",
    borderRadius: 10,
    paddingVertical: 12,
    paddingHorizontal: 20,
    marginTop: 16,
  },

  registerButtonText: {
    color: "#FFFFFF",
    fontWeight: "600",
    fontSize: 14,
  },

  retryButton: {
    backgroundColor: "#5886D2",
    borderRadius: 10,
    paddingVertical: 10,
    paddingHorizontal: 18,
    marginTop: 15,
  },

  retryButtonText: {
    color: "#FFFFFF",
    fontWeight: "600",
  },

  note: {
    fontSize: 12,
    lineHeight: 18,
    color: "#888888",
    marginTop: 12,
    textAlign: "center",
  },
});
