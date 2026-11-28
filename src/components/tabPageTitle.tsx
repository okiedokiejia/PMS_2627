import { useCallback } from "react";
import { View, Text, TouchableOpacity, StyleSheet } from "react-native";
import {
  router,
  useFocusEffect,
  useLocalSearchParams,
  useNavigation,
  type Href,
} from "expo-router";
import BackArrow from "./backArrow";
import { headerStyles } from "../styles/header.styles";

type TabPageTitleProps = {
  title: string;
};

// Título das páginas da barra inferior.
// A seta de voltar só aparece quando a página foi aberta a partir de um botão.
export default function TabPageTitle({ title }: TabPageTitleProps) {
  const { from } = useLocalSearchParams<{ from?: string }>();
  const navigation = useNavigation();

  // Ao sair da página, esquecer de onde se veio (para não ficar a seta ao voltar pela barra)
  useFocusEffect(
    useCallback(
      () => () => navigation.setParams({ from: undefined } as never),
      [navigation],
    ),
  );

  return (
    <View style={styles.row}>
      {from && (
        <TouchableOpacity
          style={styles.backButton}
          onPress={() => router.navigate(from as Href)}
          activeOpacity={0.7}
        >
          <BackArrow />
        </TouchableOpacity>
      )}

      <Text style={[headerStyles.title, styles.title]}>{title}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  // Ocupa o espaço livre; se o título não couber, passa para duas linhas
  row: {
    flex: 1,
    flexDirection: "row",
    alignItems: "center",
    marginRight: 12,
  },

  backButton: {
    marginLeft: -11,
    paddingRight: 10,
    paddingVertical: 5,
  },

  title: {
    flexShrink: 1,
  },
});
