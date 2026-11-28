import { useState } from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
} from "react-native";

type GratitudeExerciseProps = {
  color: string;
  onFinish: () => void;
};

const PLACEHOLDERS = [
  "Ex.: Um café com calma de manhã",
  "Ex.: Uma mensagem de alguém de quem gosto",
  "Ex.: Um sorriso da pessoa de quem cuido",
];

// Escrever 3 coisas boas do dia (o texto não é guardado)
export default function GratitudeExercise({
  color,
  onFinish,
}: GratitudeExerciseProps) {
  const [answers, setAnswers] = useState(["", "", ""]);

  const updateAnswer = (index: number, text: string) => {
    setAnswers(answers.map((answer, i) => (i === index ? text : answer)));
  };

  // Basta escrever uma coisa para poder concluir
  const canFinish = answers.some((answer) => answer.trim().length > 0);

  return (
    <View>
      <Text style={styles.intro}>
        Pensa no teu dia e escreve 3 coisas boas que aconteceram, mesmo que
        sejam pequenas.
      </Text>

      {answers.map((answer, index) => (
        <View key={index} style={styles.inputRow}>
          <View style={[styles.number, { backgroundColor: color }]}>
            <Text style={styles.numberText}>{index + 1}</Text>
          </View>

          <TextInput
            style={styles.input}
            value={answer}
            onChangeText={(text) => updateAnswer(index, text)}
            placeholder={PLACEHOLDERS[index]}
            placeholderTextColor="#999999"
            multiline
            maxLength={200}
          />
        </View>
      ))}

      <Text style={styles.privacyNote}>
        O que escreves aqui não fica guardado. É só para ti.
      </Text>

      <TouchableOpacity
        style={[
          styles.button,
          { backgroundColor: color },
          !canFinish && styles.buttonDisabled,
        ]}
        onPress={onFinish}
        disabled={!canFinish}
        activeOpacity={0.8}
      >
        <Text style={styles.buttonText}>Concluir</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  intro: {
    fontSize: 15,
    color: "#333333",
    lineHeight: 22,
    marginBottom: 20,
  },

  inputRow: {
    flexDirection: "row",
    alignItems: "flex-start",
    gap: 12,
    marginBottom: 14,
  },

  number: {
    width: 30,
    height: 30,
    borderRadius: 15,
    justifyContent: "center",
    alignItems: "center",
    marginTop: 10,
  },

  numberText: {
    color: "#FFFFFF",
    fontWeight: "bold",
  },

  input: {
    flex: 1,
    minHeight: 50,
    borderWidth: 1,
    borderColor: "#DDD",
    borderRadius: 12,
    padding: 12,
    fontSize: 15,
    textAlignVertical: "top",
  },

  privacyNote: {
    fontSize: 12,
    color: "#777777",
    marginBottom: 20,
  },

  button: {
    paddingVertical: 15,
    borderRadius: 30,
    alignItems: "center",
  },

  buttonText: {
    color: "#FFFFFF",
    fontSize: 16,
    fontWeight: "bold",
  },

  buttonDisabled: {
    opacity: 0.45,
  },
});
