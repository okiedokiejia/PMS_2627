
import { StyleSheet } from "react-native";

export const BLUE = "#5886D2";

export const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: "#FFFFFF",
  },

  header: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "#FFFFFF",
    borderBottomWidth: 1,
    borderBottomColor: "#F0F0F0",
    position: "relative",
    zIndex: 1,
  },

  backButton: {
    position: "absolute",
    left: 20,
    bottom: 12,
    zIndex: 2,
  },

  container: {
    paddingHorizontal: 22,
    paddingTop: 24,
  },

  intro: {
    alignItems: "center",
    marginBottom: 28,
  },

  introIcon: {
    width: 65,
    height: 65,
    borderRadius: 33,
    backgroundColor: "#EFF4FC",
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 14,
  },

  title: {
    fontSize: 23,
    fontWeight: "bold",
    color: "#333333",
    textAlign: "center",
    marginBottom: 10,
  },

  subtitle: {
    fontSize: 14,
    color: "#777777",
    lineHeight: 22,
    textAlign: "center",
  },

  section: {
    marginBottom: 18,
    padding: 17,
    backgroundColor: "#F8F9FB",
    borderRadius: 16,
  },

  sectionHeader: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 13,
    gap: 10,
  },

  iconBox: {
    width: 34,
    height: 34,
    borderRadius: 10,
    backgroundColor: "#EAF0FA",
    alignItems: "center",
    justifyContent: "center",
  },

  sectionTitle: {
    flex: 1,
    fontSize: 16,
    fontWeight: "bold",
    color: "#333333",
  },

  sectionContent: {
    gap: 10,
  },

  paragraph: {
    fontSize: 14,
    color: "#666666",
    lineHeight: 22,
  },

  bullet: {
    fontSize: 14,
    color: "#666666",
    lineHeight: 22,
    paddingLeft: 5,
  },

  notice: {
    flexDirection: "row",
    alignItems: "flex-start",
    gap: 9,
    padding: 12,
    backgroundColor: "#FFF7E8",
    borderRadius: 10,
    marginTop: 3,
  },

  noticeText: {
    flex: 1,
    fontSize: 13,
    color: "#805B24",
    lineHeight: 20,
  },

  footer: {
    alignItems: "center",
    marginTop: 8,
    paddingTop: 20,
    borderTopWidth: 1,
    borderTopColor: "#EEEEEE",
  },

  footerText: {
    fontSize: 15,
    fontWeight: "bold",
    color: BLUE,
  },

  footerSubtext: {
    fontSize: 12,
    color: "#999999",
    marginTop: 5,
    textAlign: "center",
  },

  consentCard: {
    marginTop: 24,
    marginBottom: 8,
    padding: 18,
    borderRadius: 16,
    backgroundColor: "#F0F5FC",
    borderWidth: 1,
    borderColor: "#DCE7F7",
    gap: 10,
  },

  consentTitle: {
    fontSize: 17,
    fontWeight: "bold",
    color: "#333333",
  },

  consentDescription: {
    fontSize: 14,
    lineHeight: 21,
    color: "#666666",
  },

  consentButton: {
    backgroundColor: BLUE,
    borderRadius: 22,
    paddingVertical: 12,
    paddingHorizontal: 18,
    alignItems: "center",
    marginTop: 4,
  },

  consentButtonAccepted: {
    backgroundColor: "#7A9986",
  },

  consentButtonDisabled: {
    opacity: 0.7,
  },

  consentButtonText: {
    color: "#FFFFFF",
    fontSize: 14,
    fontWeight: "600",
  },

  consentHint: {
    fontSize: 13,
    color: "#777777",
    marginTop: 4,
  },
});
