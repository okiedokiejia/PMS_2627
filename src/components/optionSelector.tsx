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
            <Text
              style={[styles.label, isSelected && styles.labelSelected]}
              numberOfLines={1}
              adjustsFontSizeToFit
              minimumFontScale={0.85}
            >
              {option.label}
            </Text>
          </TouchableOpacity>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  // Opções na mesma linha
  container: {
    flexDirection: "row",
    gap: 8,
  },

  option: {
    flexGrow: 1,
    alignItems: "center",
    borderWidth: 1.5,
    borderColor: "#5886D2",
    borderRadius: 20,
    paddingVertical: 8,
    paddingHorizontal: 12,
    backgroundColor: "#FFFFFF",
  },

  optionSelected: {
    backgroundColor: "#5886D2",
    borderColor: "#5886D2",
  },

  label: {
    fontSize: 15,
    color: "#5886D2",
  },

  labelSelected: {
    color: "#FFFFFF",
    fontWeight: "bold",
  },
});
