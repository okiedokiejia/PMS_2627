import { View, Text, TouchableOpacity, StyleSheet } from "react-native";

type LevelSelectorProps = {
  labels: readonly string[];
  selectedLevel: number | null;
  onSelectLevel: (level: number) => void;
};

// Barra de níveis (1 a N): os segmentos até ao nível escolhido ficam preenchidos
export default function LevelSelector({
  labels,
  selectedLevel,
  onSelectLevel,
}: LevelSelectorProps) {
  return (
    <View>
      {/* NÍVEL ESCOLHIDO */}
      <Text style={styles.selectedText}>
        {selectedLevel
          ? `${selectedLevel} - ${labels[selectedLevel - 1]}`
          : "Toca num nível"}
      </Text>

      {/* SEGMENTOS */}
      <View style={styles.bar}>
        {labels.map((label, index) => {
          const level = index + 1;
          const isFilled = selectedLevel !== null && level <= selectedLevel;

          return (
            <TouchableOpacity
              key={label}
              style={[styles.segment, isFilled && styles.segmentFilled]}
              onPress={() => onSelectLevel(level)}
              activeOpacity={0.7}
              accessibilityLabel={`${level} - ${label}`}
            />
          );
        })}
      </View>

      {/* EXTREMOS */}
      <View style={styles.limits}>
        <Text style={styles.limitText}>{labels[0]}</Text>
        <Text style={styles.limitText}>{labels[labels.length - 1]}</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  selectedText: {
    alignSelf: "flex-end",
    fontSize: 15,
    fontWeight: "bold",
    color: "#5886D2",
    marginBottom: 12,
  },

  bar: {
    flexDirection: "row",
    gap: 6,
  },

  segment: {
    flex: 1,
    height: 14,
    borderRadius: 7,
    backgroundColor: "#ECEEF2",
  },

  segmentFilled: {
    backgroundColor: "#5886D2",
  },

  limits: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginTop: 8,
  },

  limitText: {
    fontSize: 13,
    color: "#777777",
  },
});
