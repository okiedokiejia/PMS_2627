import { View, Text, TouchableOpacity, StyleSheet } from "react-native";

type Segment<T extends string> = {
  value: T;
  label: string;
};

type SegmentedControlProps<T extends string> = {
  segments: readonly Segment<T>[];
  selectedValue: T;
  onSelect: (value: T) => void;
};

export default function SegmentedControl<T extends string>({
  segments,
  selectedValue,
  onSelect,
}: SegmentedControlProps<T>) {
  return (
    <View style={styles.container}>
      {segments.map((segment) => {
        const isSelected = selectedValue === segment.value;

        return (
          <TouchableOpacity
            key={segment.value}
            style={[styles.segment, isSelected && styles.segmentSelected]}
            onPress={() => onSelect(segment.value)}
            activeOpacity={0.7}
          >
            <Text style={[styles.label, isSelected && styles.labelSelected]}>
              {segment.label}
            </Text>
          </TouchableOpacity>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    backgroundColor: "#ECEEF2",
    borderRadius: 25,
    padding: 4,
  },

  segment: {
    flex: 1,
    paddingVertical: 10,
    borderRadius: 21,
    alignItems: "center",
  },

  segmentSelected: {
    backgroundColor: "#FFFFFF",
    shadowColor: "#000000",
    shadowOpacity: 0.08,
    shadowRadius: 4,
    shadowOffset: { width: 0, height: 1 },
    elevation: 2,
  },

  label: {
    fontSize: 15,
    color: "#555555",
  },

  labelSelected: {
    color: "#000000",
    fontWeight: "bold",
  },
});
