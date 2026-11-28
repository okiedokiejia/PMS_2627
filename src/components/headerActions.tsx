import { View, TouchableOpacity, StyleSheet } from "react-native";
import { router } from "expo-router";
import HelpButton from "./helpButton";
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
      <HelpButton onPress={onHelpPress} />

      {/* BOTÃO PERFIL */}
      <TouchableOpacity
        onPress={onProfilePress ?? (() => router.push("/profile"))}
        activeOpacity={0.7}
        accessibilityRole="button"
        accessibilityLabel="Perfil"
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
});
