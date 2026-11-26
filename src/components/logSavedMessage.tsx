import { View, Text, TouchableOpacity, StyleSheet } from "react-native";
import { Ionicons } from "@react-native-vector-icons/ionicons";

type LogSavedMessageProps = {
  onViewProgress: () => void;
  onGoHome: () => void;
};

// Mensagem mostrada depois de guardar o registo do dia
export default function LogSavedMessage({
  onViewProgress,
  onGoHome,
}: LogSavedMessageProps) {
  return (
    <View style={styles.container}>
      {/* CONFIRMAÇÃO */}
      <View style={styles.content}>
        <View style={styles.outerCircle}>
          <View style={styles.innerCircle}>
            <Ionicons name="checkmark" size={56} color="#FFFFFF" />
          </View>
        </View>

        <Text style={styles.message}>Registo guardado</Text>

        <Text style={styles.description}>
          Obrigada por tirares um momento para ti. Cada registo ajuda-te a
          perceber como te sentes.
        </Text>
      </View>

      {/* BOTÃO EVOLUÇÃO */}
      <TouchableOpacity style={styles.button} onPress={onViewProgress}>
        <Text style={styles.buttonText}>Ver a minha evolução</Text>
      </TouchableOpacity>

      {/* BOTÃO INÍCIO */}
      <TouchableOpacity style={styles.secondaryButton} onPress={onGoHome}>
        <Text style={styles.secondaryButtonText}>Voltar ao início</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },

  content: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },

  outerCircle: {
    width: 180,
    height: 180,
    borderRadius: 90,
    backgroundColor: "#E3EBF8",
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 35,
  },

  innerCircle: {
    width: 115,
    height: 115,
    borderRadius: 57.5,
    backgroundColor: "#5886D2",
    justifyContent: "center",
    alignItems: "center",
  },

  message: {
    fontSize: 22,
    fontWeight: "bold",
    color: "#000000",
    marginBottom: 15,
  },

  description: {
    fontSize: 15,
    color: "#777777",
    textAlign: "center",
    lineHeight: 22,
    paddingHorizontal: 10,
  },

  button: {
    width: "100%",
    backgroundColor: "#5886D2",
    paddingVertical: 16,
    borderRadius: 30,
    alignItems: "center",
    marginBottom: 15,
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
