import { View, Text, TouchableOpacity, StyleSheet } from "react-native";
import { Ionicons } from "@react-native-vector-icons/ionicons";

type ActivityCompleteProps = {
  onMoreActivities: () => void;
  onGoHome: () => void;
};

// Mensagem mostrada no fim de uma atividade
export default function ActivityComplete({
  onMoreActivities,
  onGoHome,
}: ActivityCompleteProps) {
  return (
    <View style={styles.container}>
      <View style={styles.outerCircle}>
        <View style={styles.innerCircle}>
          <Ionicons name="checkmark" size={50} color="#FFFFFF" />
        </View>
      </View>

      <Text style={styles.title}>Muito bem!</Text>
      <Text style={styles.message}>
        Tiraste um momento para ti. Pequenas pausas como esta ajudam a cuidar de
        quem cuida.
      </Text>

      <TouchableOpacity
        style={styles.button}
        onPress={onMoreActivities}
        activeOpacity={0.8}
      >
        <Text style={styles.buttonText}>Fazer outra atividade</Text>
      </TouchableOpacity>

      <TouchableOpacity
        style={styles.secondaryButton}
        onPress={onGoHome}
        activeOpacity={0.8}
      >
        <Text style={styles.secondaryButtonText}>Voltar ao início</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    alignItems: "center",
    paddingTop: 30,
  },

  outerCircle: {
    width: 160,
    height: 160,
    borderRadius: 80,
    backgroundColor: "#E3EBF8",
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 30,
  },

  innerCircle: {
    width: 100,
    height: 100,
    borderRadius: 50,
    backgroundColor: "#5886D2",
    justifyContent: "center",
    alignItems: "center",
  },

  title: {
    fontSize: 22,
    fontWeight: "bold",
    color: "#000000",
    marginBottom: 12,
  },

  message: {
    fontSize: 15,
    color: "#777777",
    textAlign: "center",
    lineHeight: 22,
    marginBottom: 35,
    paddingHorizontal: 10,
  },

  button: {
    width: "100%",
    backgroundColor: "#5886D2",
    paddingVertical: 16,
    borderRadius: 30,
    alignItems: "center",
    marginBottom: 12,
  },

  buttonText: {
    color: "#FFFFFF",
    fontSize: 16,
    fontWeight: "bold",
  },

  secondaryButton: {
    width: "100%",
    backgroundColor: "#FFFFFF",
    borderWidth: 1.5,
    borderColor: "#5886D2",
    paddingVertical: 16,
    borderRadius: 30,
    alignItems: "center",
  },

  secondaryButtonText: {
    color: "#5886D2",
    fontSize: 16,
    fontWeight: "bold",
  },
});
