import { View, Text, TouchableOpacity, StyleSheet } from "react-native";

type Option<T extends string> = {
  value: T;
  label: string;
};

type OptionSelectorProps<T extends string> = {
  options: readonly Option<T>[];
  selectedValue: T | null;
  onSelect: (value: T) => void;
};

export default function OptionSelector<T extends string>({
  options,
  selectedValue,
  onSelect,
}: OptionSelectorProps<T>) {
  return (
    <View style={styles.container}>
      {options.map((option) => {
        const isSelected = selectedValue === option.value;

        return (
          <TouchableOpacity
            key={option.value}
            style={[styles.option, isSelected && styles.optionSelected]}
            onPress={() => onSelect(option.value)}
            activeOpacity={0.7}
          >
            <Text style={[styles.label, isSelected && styles.labelSelected]}>
              {option.label}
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
    flexWrap: "wrap",
    gap: 10,
  },

  option: {
    borderWidth: 1.5,
    borderColor: "#DDDDDD",
    borderRadius: 20,
    paddingVertical: 8,
    paddingHorizontal: 18,
    backgroundColor: "#FFFFFF",
  },

  optionSelected: {
    backgroundColor: "#5886D2",
    borderColor: "#5886D2",
  },

  label: {
    fontSize: 15,
    color: "#333333",
  },

  labelSelected: {
    color: "#FFFFFF",
    fontWeight: "bold",
  },
});
