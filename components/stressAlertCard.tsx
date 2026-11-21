import { View, Text, TouchableOpacity, StyleSheet } from "react-native";

type StressAlertCardProps = {
  days: number;
  onChat: () => void;
  onBreathe?: () => void;
};

export default function StressAlertCard({
  days,
  onChat,
  onBreathe,
}: StressAlertCardProps) {
  return (
    <View style={styles.card}>
      {/* MENSAGEM */}
      <Text style={styles.title}>Stress elevado há {days} dias</Text>
      <Text style={styles.message}>
        {onBreathe
          ? "Queres conversar ou fazer um exercício de respiração?"
          : "Queres conversar um pouco sobre isso?"}
      </Text>

      {/* BOTÕES */}
      <View style={styles.buttons}>
        <TouchableOpacity
          style={styles.button}
          onPress={onChat}
          activeOpacity={0.8}
        >
          <Text style={styles.buttonText}>Conversar</Text>
        </TouchableOpacity>

        {/* Só aparece quando existir o ecrã de respiração */}
        {onBreathe && (
          <TouchableOpacity
            style={styles.secondaryButton}
            onPress={onBreathe}
            activeOpacity={0.8}
          >
            <Text style={styles.secondaryButtonText}>Respirar</Text>
          </TouchableOpacity>
        )}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: "#F3DCD5",
    borderRadius: 20,
    padding: 18,
    marginBottom: 15,
  },

  title: {
    fontSize: 17,
    fontWeight: "bold",
    color: "#000000",
    marginBottom: 6,
  },

  message: {
    fontSize: 14,
    color: "#555555",
    lineHeight: 21,
    marginBottom: 16,
  },

  buttons: {
    flexDirection: "row",
    gap: 10,
  },

  button: {
    flex: 1,
    backgroundColor: "#C0533A",
    paddingVertical: 12,
    borderRadius: 30,
    alignItems: "center",
  },

  buttonText: {
    color: "#FFFFFF",
    fontSize: 15,
    fontWeight: "bold",
  },

  secondaryButton: {
    flex: 1,
    backgroundColor: "#FFFFFF",
    borderWidth: 1.5,
    borderColor: "#C0533A",
    paddingVertical: 12,
    borderRadius: 30,
    alignItems: "center",
  },

  secondaryButtonText: {
    color: "#C0533A",
    fontSize: 15,
    fontWeight: "bold",
  },
});
