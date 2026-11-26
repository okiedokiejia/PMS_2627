import { Modal, View, Text, TouchableOpacity, StyleSheet } from "react-native";
import { Ionicons } from "@react-native-vector-icons/ionicons";

type CustomAlertProps = {
  visible: boolean;
  title: string;
  message: string;
  type?: "success" | "error" | "info" | "warning";
  buttonText?: string;
  onClose: () => void;
  // Se definido, mostra os botões Confirmar e Cancelar
  onConfirm?: () => void;
  // Textos dos botões de confirmação
  confirmText?: string;
  cancelText?: string;
};

export default function CustomAlert({
  visible,
  title,
  message,
  type = "info",
  buttonText = "Entendido",
  onClose,
  onConfirm,
  confirmText = "Confirmar",
  cancelText = "Cancelar",
}: CustomAlertProps) {
  const icon = {
    success: "checkmark-circle",
    error: "close-circle",
    info: "information-circle",
    warning: "warning",
  }[type] as "checkmark-circle" | "close-circle" | "information-circle" | "warning";

  const iconColor = {
    success: "#4CAF50",
    error: "#C0533A",
    info: "#5886D2",
    warning: "#E8663D",
  }[type];

  const iconBackground = {
    success: "#E8F5E9",
    error: "#FCEAEA",
    info: "#E8F0FC",
    warning: "#FDECE5",
  }[type];

  return (
    <Modal
      visible={visible}
      transparent
      animationType="fade"
      onRequestClose={onClose}
      statusBarTranslucent
    >
      <View style={styles.overlay}>
        <View style={styles.alertBox}>
          <View
            style={[styles.iconCircle, { backgroundColor: iconBackground }]}
          >
            <Ionicons name={icon} size={36} color={iconColor} />
          </View>

          <Text style={styles.title}>{title}</Text>

          <Text style={styles.message}>{message}</Text>

          {onConfirm ? (
            <>
              {/* CONFIRMAR */}
              <TouchableOpacity
                style={[
                  styles.button,
                  (type === "error" || type === "warning") &&
                    styles.buttonDanger,
                ]}
                onPress={onConfirm}
                activeOpacity={0.8}
              >
                <Text style={styles.buttonText}>{confirmText}</Text>
              </TouchableOpacity>

              {/* CANCELAR */}
              <TouchableOpacity
                style={styles.cancelButton}
                onPress={onClose}
                activeOpacity={0.8}
              >
                <Text style={styles.cancelButtonText}>{cancelText}</Text>
              </TouchableOpacity>
            </>
          ) : (
            <TouchableOpacity
              style={styles.button}
              onPress={onClose}
              activeOpacity={0.8}
            >
              <Text style={styles.buttonText}>{buttonText}</Text>
            </TouchableOpacity>
          )}
        </View>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    backgroundColor: "rgba(0, 0, 0, 0.45)",
    justifyContent: "center",
    alignItems: "center",
    padding: 25,
  },

  alertBox: {
    width: "100%",
    maxWidth: 340,
    backgroundColor: "#FFFFFF",
    borderRadius: 25,
    padding: 25,
    alignItems: "center",
  },

  iconCircle: {
    width: 70,
    height: 70,
    borderRadius: 35,
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 18,
  },

  title: {
    fontSize: 21,
    fontWeight: "bold",
    color: "#333333",
    textAlign: "center",
    marginBottom: 10,
  },

  message: {
    fontSize: 14,
    color: "#777777",
    textAlign: "center",
    lineHeight: 21,
    marginBottom: 25,
  },

  button: {
    width: "100%",
    backgroundColor: "#5886D2",
    paddingVertical: 16,
    borderRadius: 30,
    alignItems: "center",
  },

  buttonText: {
    color: "#FFFFFF",
    fontSize: 16,
    fontWeight: "bold",
  },

  buttonDanger: {
    backgroundColor: "#E8663D",
  },

  cancelButton: {
    width: "100%",
    paddingVertical: 16,
    borderRadius: 30,
    alignItems: "center",
    marginTop: 10,
    borderWidth: 1.5,
    borderColor: "#5886D2",
  },

  cancelButtonText: {
    color: "#5886D2",
    fontSize: 16,
    fontWeight: "bold",
  },
});
