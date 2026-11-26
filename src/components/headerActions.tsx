import { View, Text, TouchableOpacity, StyleSheet } from "react-native";
import { router } from "expo-router";
import ProfileAvatar from "./profileAvatar";

type HeaderActionsProps = {
  onHelpPress?: () => void;
  onProfilePress?: () => void;
};

export default function HeaderActions({
  onHelpPress,
  onProfilePress,
}: HeaderActionsProps) {
  return (
    <View style={styles.container}>
      {/* BOTÃO AJUDA */}
      <TouchableOpacity
        style={styles.helpButton}
        onPress={onHelpPress ?? (() => router.push("/ajuda"))}
        activeOpacity={0.7}
      >
        <Text style={styles.helpButtonText}>Ajuda</Text>
      </TouchableOpacity>

      {/* BOTÃO PERFIL */}
      <TouchableOpacity
        onPress={onProfilePress ?? (() => router.push("/profile"))}
        activeOpacity={0.7}
      >
        <ProfileAvatar size={42} />
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
  },

  helpButton: {
    backgroundColor: "#F3DCD5",
    borderWidth: 1.5,
    borderColor: "#C0533A",
    borderRadius: 20,
    paddingVertical: 6,
    paddingHorizontal: 14,
  },

  helpButtonText: {
    color: "#C0533A",
    fontSize: 14,
    fontWeight: "bold",
  },
});
