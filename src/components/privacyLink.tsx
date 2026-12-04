import { View, Text } from "react-native";
import { router } from "expo-router";
import { Ionicons } from "@react-native-vector-icons/ionicons";
import { styles } from "../styles/privacyLink.styles";

interface PrivacyLinkProps {
  description: string;
  showIcon?: boolean;
}

export default function PrivacyLink({
  description,
  showIcon = true,
}: PrivacyLinkProps) {
  return (
    <View style={styles.container}>
      {showIcon && (
        <Ionicons
          name="shield-checkmark-outline"
          size={20}
          color="#5886D2"
        />
      )}

      <Text style={styles.text}>
        {description}{" "}
        <Text
          style={styles.link}
          onPress={() => router.push("/privacy")}
          accessibilityRole="link"
        >
          Política de Privacidade
        </Text>
      </Text>
    </View>
  );
}