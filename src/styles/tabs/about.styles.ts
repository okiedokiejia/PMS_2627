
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
    width: 36,
    height: 36,
    alignItems: "center",
    justifyContent: "center",
  },

  // ScrollView
  scrollView: {
    flex: 1,
  },

  container: {
    flexGrow: 1,
    paddingHorizontal: 25,
    paddingTop: 20,
    paddingBottom: 40,
  },

  appHeader: {
    alignItems: "center",
    marginBottom: 28,
    marginTop: 10,
  },

  appIcon: {
    width: 85,
    height: 85,
    borderRadius: 24,
    backgroundColor: "#F0F5FC",
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 14,
  },

  appName: {
    fontSize: 22,
    fontWeight: "700",
    color: "#25344A",
    textAlign: "center",
  },

  appSubtitle: {
    fontSize: 14,
    color: "#777777",
    textAlign: "center",
    marginTop: 6,
  },

  card: {
    backgroundColor: "#FFFFFF",
    borderWidth: 1,
    borderColor: "#E8E8E8",
    borderRadius: 14,
    padding: 17,
    marginBottom: 16,
  },

  sectionHeader: {
    flexDirection: "row",
    alignItems: "center",
    gap: 9,
    marginBottom: 14,
  },

  sectionTitle: {
    fontSize: 17,
    fontWeight: "700",
    color: "#222222",
  },

  description: {
    fontSize: 14,
    lineHeight: 22,
    color: "#666666",
    marginBottom: 10,
  },

  feature: {
    flexDirection: "row",
    alignItems: "flex-start",
    marginBottom: 18,
    gap: 12,
  },

  featureInfo: {
    flex: 1,
  },

  featureTitle: {
    fontSize: 14,
    fontWeight: "600",
    color: "#333333",
    marginBottom: 4,
  },

  featureDescription: {
    fontSize: 13,
    lineHeight: 19,
    color: "#777777",
  },

  notice: {
    flexDirection: "row",
    alignItems: "flex-start",
    backgroundColor: "#F0F5FC",
    borderRadius: 12,
    padding: 14,
    gap: 10,
  },

  noticeText: {
    flex: 1,
    fontSize: 12,
    lineHeight: 19,
    color: "#596779",
  },

  footer: {
    textAlign: "center",
    fontSize: 12,
    color: "#999999",
    marginTop: 22,
  },
});
