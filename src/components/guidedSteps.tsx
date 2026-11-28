import { useEffect, useState } from "react";
import { View, Text, TouchableOpacity, StyleSheet } from "react-native";
import type { ActivityStep } from "../lib/activities";

type GuidedStepsProps = {
  steps: ActivityStep[];
  color: string;
  onFinish: () => void;
};

// Atividade guiada: mostra um passo de cada vez
export default function GuidedSteps({
  steps,
  color,
  onFinish,
}: GuidedStepsProps) {
  const [stepIndex, setStepIndex] = useState(0);

  const step = steps[stepIndex];
  const isLastStep = stepIndex === steps.length - 1;

  // Contagem decrescente do passo (só se o passo tiver tempo sugerido)
  const [secondsLeft, setSecondsLeft] = useState(step.seconds ?? 0);

  // Recomeçar a contagem sempre que muda de passo
  useEffect(() => {
    setSecondsLeft(step.seconds ?? 0);
  }, [stepIndex, step.seconds]);

  useEffect(() => {
    if (secondsLeft <= 0) {
      return;
    }

    const timeout = setTimeout(() => setSecondsLeft(secondsLeft - 1), 1000);
    return () => clearTimeout(timeout);
  }, [secondsLeft]);

  const goNext = () => {
    if (isLastStep) {
      onFinish();
    } else {
      setStepIndex(stepIndex + 1);
    }
  };

  return (
    <View>
      {/* PROGRESSO */}
      <Text style={styles.progressText}>
        Passo {stepIndex + 1} de {steps.length}
      </Text>

      <View style={styles.progressTrack}>
        <View
          style={[
            styles.progressFill,
            {
              backgroundColor: color,
              width: `${((stepIndex + 1) / steps.length) * 100}%`,
            },
          ]}
        />
      </View>

      {/* PASSO ATUAL */}
      <View style={styles.stepCard}>
        <Text style={styles.stepTitle}>{step.title}</Text>
        <Text style={styles.stepText}>{step.text}</Text>

        {step.seconds !== undefined && (
          <Text style={[styles.timer, { color }]}>
            {secondsLeft > 0
              ? `${secondsLeft} s`
              : "Quando estiveres pronto/a, avança"}
          </Text>
        )}
      </View>

      {/* BOTÕES */}
      <View style={styles.buttons}>
        <TouchableOpacity
          style={[
            styles.secondaryButton,
            { borderColor: color },
            stepIndex === 0 && styles.buttonDisabled,
          ]}
          onPress={() => setStepIndex(stepIndex - 1)}
          disabled={stepIndex === 0}
          activeOpacity={0.8}
        >
          <Text style={[styles.secondaryButtonText, { color }]}>Anterior</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={[styles.button, { backgroundColor: color }]}
          onPress={goNext}
          activeOpacity={0.8}
        >
          <Text style={styles.buttonText}>
            {isLastStep ? "Concluir" : "Seguinte"}
          </Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  progressText: {
    fontSize: 13,
    color: "#777777",
    marginBottom: 8,
  },

  progressTrack: {
    height: 8,
    borderRadius: 4,
    backgroundColor: "#ECEEF2",
    overflow: "hidden",
    marginBottom: 25,
  },

  progressFill: {
    height: "100%",
    borderRadius: 4,
  },

  stepCard: {
    backgroundColor: "#FFFFFF",
    borderWidth: 1,
    borderColor: "#E5E5E5",
    borderRadius: 20,
    padding: 22,
    minHeight: 220,
    marginBottom: 25,
    shadowColor: "#000000",
    shadowOpacity: 0.06,
    shadowRadius: 6,
    shadowOffset: { width: 0, height: 2 },
    elevation: 2,
  },

  stepTitle: {
    fontSize: 20,
    fontWeight: "bold",
    color: "#000000",
    marginBottom: 12,
  },

  stepText: {
    fontSize: 16,
    color: "#333333",
    lineHeight: 25,
  },

  timer: {
    fontSize: 15,
    fontWeight: "bold",
    marginTop: 20,
  },

  buttons: {
    flexDirection: "row",
    gap: 12,
  },

  button: {
    flex: 1,
    paddingVertical: 14,
    borderRadius: 30,
    alignItems: "center",
  },

  buttonText: {
    color: "#FFFFFF",
    fontSize: 16,
    fontWeight: "bold",
  },

  secondaryButton: {
    flex: 1,
    backgroundColor: "#FFFFFF",
    borderWidth: 1.5,
    paddingVertical: 14,
    borderRadius: 30,
    alignItems: "center",
  },

  secondaryButtonText: {
    fontSize: 16,
    fontWeight: "bold",
  },

  buttonDisabled: {
    opacity: 0.4,
  },
});
