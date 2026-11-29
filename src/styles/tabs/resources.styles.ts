import { StyleSheet } from "react-native";

export const styles = StyleSheet.create({
  container: {
    flexGrow: 1,
    padding: 25,
    paddingTop: 60,
    backgroundColor: "#FFFFFF",
  },

  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 20,
  },


  searchBox: {
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
    borderWidth: 1,
    borderColor: "#E5E5E5",
    borderRadius: 30,
    paddingHorizontal: 16,
    height: 48,
    marginBottom: 15,
  },

  searchInput: {
    flex: 1,
    fontSize: 15,
    color: "#333333",
  },

  filters: {
    marginHorizontal: -25,
    marginBottom: 20,
    flexGrow: 0,
  },

  filtersContent: {
    paddingHorizontal: 25,
    gap: 8,
  },

  chip: {
    borderWidth: 1.5,
    borderColor: "#5886D2",
    borderRadius: 20,
    paddingVertical: 7,
    paddingHorizontal: 16,
    backgroundColor: "#FFFFFF",
  },

  chipSelected: {
    backgroundColor: "#5886D2",
  },

  chipText: {
    fontSize: 14,
    color: "#5886D2",
  },

  chipTextSelected: {
    color: "#FFFFFF",
    fontWeight: "bold",
  },

  list: {
    gap: 12,
  },

  sectionHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },

  sectionTitle: {
    fontSize: 17,
    fontWeight: "bold",
    color: "#333333",
  },

  sectionCount: {
    fontSize: 13,
    color: "#777777",
  },

  card: {
    flexDirection: "row",
    alignItems: "center",
    gap: 14,
    backgroundColor: "#FFFFFF",
    borderWidth: 1,
    borderColor: "#E5E5E5",
    borderRadius: 16,
    padding: 16,
    shadowColor: "#000000",
    shadowOpacity: 0.05,
    shadowRadius: 4,
    shadowOffset: { width: 0, height: 2 },
    elevation: 1,
  },

  cardIcon: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: "#E3EBF8",
    alignItems: "center",
    justifyContent: "center",
  },

  cardText: {
    flex: 1,
  },

  cardTitle: {
    fontSize: 15,
    fontWeight: "bold",
    color: "#333333",
    marginBottom: 3,
  },

  cardSummary: {
    fontSize: 13,
    lineHeight: 18,
    color: "#777777",
  },

  cardCount: {
    fontSize: 12,
    color: "#5886D2",
    marginTop: 4,
  },

  resourceCategory: {
    fontSize: 12,
    fontWeight: "600",
    color: "#5886D2",
    marginBottom: 2,
  },

  cardDetails: {
    flexDirection: "row",
    gap: 8,
    marginTop: 10,
  },

  cardDetail: {
    flexDirection: "row",
    alignItems: "center",
    gap: 4,
    backgroundColor: "#E3EBF8",
    borderRadius: 12,
    paddingVertical: 4,
    paddingHorizontal: 10,
  },

  cardDetailText: {
    fontSize: 12,
    fontWeight: "600",
    color: "#5886D2",
  },

  centered: {
    alignItems: "center",
    paddingVertical: 50,
    paddingHorizontal: 10,
    gap: 15,
  },

  emptyText: {
    fontSize: 15,
    lineHeight: 22,
    color: "#666666",
    textAlign: "center",
  },

  retryButton: {
    backgroundColor: "#5886D2",
    borderRadius: 20,
    paddingVertical: 10,
    paddingHorizontal: 20,
  },

  retryButtonText: {
    color: "#FFFFFF",
    fontSize: 14,
    fontWeight: "bold",
  },
});
