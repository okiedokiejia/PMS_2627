import { useEffect, useRef, useState } from "react";
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  Animated,
  Easing,
} from "react-native";

// Duração total e de cada fase (em segundos)
const TOTAL_SECONDS = 120;
const PHASE_SECONDS = 5;

// Fases da respiração 5-5-5 e o tamanho do círculo no fim de cada uma
const PHASES = [
  { label: "Inspira", scale: 1 },
  { label: "Segura", scale: 1 },
  { label: "Expira", scale: 0.6 },
];

type BreathingExerciseProps = {
  onFinish: () => void;
};

// Formatar segundos como "1:05"
function formatTime(seconds: number) {
  const minutes = Math.floor(seconds / 60);
  const rest = String(seconds % 60).padStart(2, "0");
  return `${minutes}:${rest}`;
}

export default function BreathingExercise({
  onFinish,
}: BreathingExerciseProps) {
  // Segundos que já passaram e se o exercício está a correr
  const [elapsed, setElapsed] = useState(0);
  const [running, setRunning] = useState(true);

  // Tamanho do círculo animado (0.6 = pequeno, 1 = grande)
  const scale = useRef(new Animated.Value(0.6)).current;

  // Fase atual (0 = Inspira, 1 = Segura, 2 = Expira) e segundos que faltam nela
  const cycleSecond = elapsed % (PHASE_SECONDS * PHASES.length);
  const phaseIndex = Math.floor(cycleSecond / PHASE_SECONDS);
  const secondsLeftInPhase = PHASE_SECONDS - (cycleSecond % PHASE_SECONDS);

  // Contar o tempo de segundo a segundo
  useEffect(() => {
    if (!running) {
      return;
    }

    const interval = setInterval(() => {
      setElapsed((current) => current + 1);
    }, 1000);

    return () => clearInterval(interval);
  }, [running]);

  // Terminar quando chega ao fim
  useEffect(() => {
    if (elapsed >= TOTAL_SECONDS) {
      setRunning(false);
      onFinish();
    }
  }, [elapsed, onFinish]);

  // Animar o círculo até ao tamanho da fase atual
  useEffect(() => {
    if (!running) {
      return;
    }

    const animation = Animated.timing(scale, {
      toValue: PHASES[phaseIndex].scale,
      duration: secondsLeftInPhase * 1000,
      easing: Easing.inOut(Easing.ease),
      useNativeDriver: true,
    });

    animation.start();

    // Ao pausar ou mudar de fase, parar a animação onde está
    return () => animation.stop();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [phaseIndex, running]);

  const remaining = Math.max(TOTAL_SECONDS - elapsed, 0);

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Respiração 5-5-5</Text>
      <Text style={styles.subtitle}>Segue o círculo durante 2 minutos</Text>

      {/* CÍRCULOS */}
      <View style={styles.circleArea}>
        <View style={styles.outerCircle} />
        <View style={styles.middleCircle} />

        <Animated.View
          style={[styles.innerCircle, { transform: [{ scale }] }]}
        />

        <View style={styles.circleTextBox}>
          <Text style={styles.phaseText}>
            {running ? PHASES[phaseIndex].label : "Em pausa"}
          </Text>
          {running && (
            <Text style={styles.phaseSeconds}>
              {secondsLeftInPhase}{" "}
              {secondsLeftInPhase === 1 ? "segundo" : "segundos"}
            </Text>
          )}
        </View>
      </View>

      {/* TEMPO RESTANTE */}
      <Text style={styles.remaining}>Faltam {formatTime(remaining)}</Text>

      <View style={styles.progressTrack}>
        <View
          style={[
            styles.progressFill,
            { width: `${(elapsed / TOTAL_SECONDS) * 100}%` },
          ]}
        />
      </View>

      {/* BOTÕES */}
      <View style={styles.buttons}>
        <TouchableOpacity
          style={styles.secondaryButton}
          onPress={() => setRunning(!running)}
          activeOpacity={0.8}
        >
          <Text style={styles.secondaryButtonText}>
            {running ? "Pausa" : "Continuar"}
          </Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.button}
          onPress={onFinish}
          activeOpacity={0.8}
        >
          <Text style={styles.buttonText}>Terminar</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const CIRCLE_SIZE = 240;

const styles = StyleSheet.create({
  container: {
    alignItems: "center",
  },

  title: {
    fontSize: 20,
    fontWeight: "bold",
    color: "#000000",
    marginBottom: 6,
  },

  subtitle: {
    fontSize: 14,
    color: "#777777",
    marginBottom: 30,
  },

  circleArea: {
    width: CIRCLE_SIZE,
    height: CIRCLE_SIZE,
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 30,
  },

  outerCircle: {
    position: "absolute",
    width: CIRCLE_SIZE,
    height: CIRCLE_SIZE,
    borderRadius: CIRCLE_SIZE / 2,
    backgroundColor: "#E3EBF8",
  },

  middleCircle: {
    position: "absolute",
    width: CIRCLE_SIZE * 0.75,
    height: CIRCLE_SIZE * 0.75,
    borderRadius: (CIRCLE_SIZE * 0.75) / 2,
    backgroundColor: "#C5D5F0",
  },

  innerCircle: {
    position: "absolute",
    width: CIRCLE_SIZE * 0.75,
    height: CIRCLE_SIZE * 0.75,
    borderRadius: (CIRCLE_SIZE * 0.75) / 2,
    backgroundColor: "#5886D2",
  },

  circleTextBox: {
    alignItems: "center",
  },

  phaseText: {
    fontSize: 22,
    fontWeight: "bold",
    color: "#FFFFFF",
  },

  phaseSeconds: {
    fontSize: 13,
    color: "#FFFFFF",
    marginTop: 2,
  },

  remaining: {
    fontSize: 14,
    color: "#333333",
    marginBottom: 10,
  },

  progressTrack: {
    width: "100%",
    height: 10,
    borderRadius: 5,
    backgroundColor: "#ECEEF2",
    overflow: "hidden",
    marginBottom: 30,
  },

  progressFill: {
    height: "100%",
    borderRadius: 5,
    backgroundColor: "#5886D2",
  },

  buttons: {
    flexDirection: "row",
    gap: 12,
    width: "100%",
  },

  button: {
    flex: 1,
    backgroundColor: "#5886D2",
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
    borderColor: "#5886D2",
    paddingVertical: 14,
    borderRadius: 30,
    alignItems: "center",
  },

  secondaryButtonText: {
    color: "#5886D2",
    fontSize: 16,
    fontWeight: "bold",
  },
});
