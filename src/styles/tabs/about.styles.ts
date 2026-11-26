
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

  appLogo: {
    width: 100,
    height: 100,
    marginBottom: 10,
  },

  appName: {
    fontFamily: "DancingScript_700Bold",
    fontSize: 38,
    color: "#5886D2",
    textAlign: "center",
    alignSelf: "stretch",
  },

  appSubtitle: {
    fontSize: 16,
    color: "#777777",
    textAlign: "center",
    lineHeight: 23,
    marginTop: 6,
  },

  card: {
    backgroundColor: "#FFFFFF",
    borderWidth: 1,
    borderColor: "#E8E8E8",
    borderRadius: 16,
    padding: 18,
    marginBottom: 16,
    gap: 14,
  },

  sectionHeader: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
  },

  // Largura fixa para alinhar os textos
  iconBox: {
    width: 24,
    alignItems: "center",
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
    marginLeft: 36,
  },

  feature: {
    flexDirection: "row",
    alignItems: "flex-start",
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
    backgroundColor: "#F7F8FA",
    borderRadius: 16,
    padding: 16,
    gap: 12,
  },

  noticeIcon: {
    width: 24,
    alignItems: "center",
  },

  noticeText: {
    flex: 1,
    fontSize: 14,
    lineHeight: 21,
    color: "#555555",
  },

  footer: {
    textAlign: "center",
    fontSize: 12,
    color: "#999999",
    marginTop: 22,
  },
});
