import { View, Text, TouchableOpacity, StyleSheet } from "react-native";
import { MaterialDesignIcons } from "@react-native-vector-icons/material-design-icons";

// Opções de humor (1 = Muito mal, 5 = Muito bem)
const MOODS = [
  {
    value: 1,
    label: "Muito mal",
    icon: "emoticon-frown-outline",
    color: "#D9534F",
  },
  { value: 2, label: "Mal", icon: "emoticon-sad-outline", color: "#E07A3F" },
  {
    value: 3,
    label: "Razoável",
    icon: "emoticon-neutral-outline",
    color: "#E3C93B",
  },
  { value: 4, label: "Bem", icon: "emoticon-happy-outline", color: "#9CC26A" },
  {
    value: 5,
    label: "Muito bem",
    icon: "emoticon-excited-outline",
    color: "#5DB847",
  },
] as const;

type MoodSelectorProps = {
  selectedMood: number | null;
  onSelectMood: (mood: number) => void;
};

export default function MoodSelector({
  selectedMood,
  onSelectMood,
}: MoodSelectorProps) {
  return (
    <View style={styles.container}>
      {MOODS.map((mood) => {
        const isSelected = selectedMood === mood.value;

        return (
          <TouchableOpacity
            key={mood.value}
            style={styles.option}
            onPress={() => onSelectMood(mood.value)}
            activeOpacity={0.7}
          >
            {/* ÍCONE DO HUMOR */}
            <View
              style={[
                styles.iconCircle,
                isSelected && {
                  borderColor: mood.color,
                  backgroundColor: "#FFFFFF",
                },
              ]}
            >
              <MaterialDesignIcons
                name={mood.icon}
                size={34}
                color={mood.color}
              />
            </View>

            {/* NOME DO HUMOR */}
            <Text style={[styles.label, isSelected && styles.labelSelected]}>
              {mood.label}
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
    justifyContent: "space-between",
  },

  option: {
    alignItems: "center",
    flex: 1,
  },

  iconCircle: {
    width: 54,
    height: 54,
    borderRadius: 27,
    backgroundColor: "#ECEEF2",
    borderWidth: 2,
    borderColor: "transparent",
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 6,
  },

  label: {
    fontSize: 12,
    color: "#333333",
    textAlign: "center",
  },

  labelSelected: {
    fontWeight: "bold",
  },
});
