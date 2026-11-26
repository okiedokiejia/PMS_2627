import { StyleSheet } from "react-native";

export const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: "#FFFFFF",
  },

  container: {
    flexGrow: 1,
    paddingHorizontal: 25,
    paddingTop: 125,
    paddingBottom: 30,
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

  banner: {
    backgroundColor: "#F3DCD5",
    borderWidth: 1.5,
    borderColor: "#C0533A",
    borderRadius: 20,
    padding: 18,
    marginBottom: 30,
  },

  bannerHeader: {
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
    marginBottom: 10,
  },

  bannerTitle: {
    fontSize: 17,
    fontWeight: "bold",
    color: "#C0533A",
  },

  bannerText: {
    fontSize: 14,
    color: "#333333",
    lineHeight: 21,
  },

  sectionTitle: {
    fontSize: 17,
    fontWeight: "bold",
    color: "#000000",
    marginBottom: 15,
  },

  card: {
    flexDirection: "row",
    alignItems: "center",
    gap: 14,
    backgroundColor: "#FFFFFF",
    borderWidth: 1,
    borderColor: "#E5E5E5",
    borderRadius: 20,
    padding: 16,
    marginBottom: 15,
    shadowColor: "#000000",
    shadowOpacity: 0.06,
    shadowRadius: 6,
    shadowOffset: { width: 0, height: 2 },
    elevation: 2,
  },

  iconCircle: {
    width: 48,
    height: 48,
    borderRadius: 24,
    justifyContent: "center",
    alignItems: "center",
  },

  iconImage: {
  width: 32,
  height: 32,
},

  cardText: {
    flex: 1,
  },

  cardTitle: {
    fontSize: 16,
    fontWeight: "bold",
    color: "#000000",
  },

  cardSubtitle: {
    fontSize: 13,
    color: "#777777",
    marginTop: 2,
  },

  callButton: {
    backgroundColor: "#5886D2",
    paddingVertical: 10,
    paddingHorizontal: 20,
    borderRadius: 20,
  },

  callButtonText: {
    color: "#FFFFFF",
    fontSize: 14,
    fontWeight: "bold",
  },

  note: {
    fontSize: 12,
    color: "#777777",
    textAlign: "center",
    lineHeight: 18,
    marginTop: 10,
    paddingHorizontal: 10,
  },

  spacer: {
    flex: 1,
    maxHeight: 20,
  },

  secondaryButton: {
    borderWidth: 1.5,
    borderColor: "#5886D2",
    backgroundColor: "#FFFFFF",
    paddingVertical: 16,
    borderRadius: 30,
    alignItems: "center",
  },

  secondaryButtonText: {
    color: "#5886D2",
    fontSize: 16,
    fontWeight: "bold",
  },
});