import { useCallback, useState } from "react";
import {
  View,
  Text,
  TouchableOpacity,
  ScrollView,
  KeyboardAvoidingView,
  Platform,
} from "react-native";
import { router, useLocalSearchParams } from "expo-router";
import HeaderActions from "../../components/headerActions";
import BreathingExercise from "../../components/breathingExercise";
import GuidedSteps from "../../components/guidedSteps";
import GratitudeExercise from "../../components/gratitudeExercise";
import ActivityComplete from "../../components/activityComplete";
import { getActivity } from "../../lib/activities";
import { styles } from "../../styles/tabs/activity.styles";
import BackArrow from "../../components/backArrow";
import { headerStyles } from "../../styles/header.styles";
import { useSafeAreaInsets } from "react-native-safe-area-context";

// Página de uma atividade (o id vem do endereço, ex.: /activity/breathing)
export default function ActivityScreen() {
  const insets = useSafeAreaInsets();
  const { id } = useLocalSearchParams<{ id: string }>();
  const activity = getActivity(id ?? "");

  // Mostrar a mensagem final depois de concluir
  const [finished, setFinished] = useState(false);

  // useCallback para o exercício de respiração não reiniciar a cada render
  const handleFinish = useCallback(() => setFinished(true), []);

  const goBack = () =>
    router.canGoBack() ? router.back() : router.replace("/atividades");

  // Conteúdo da atividade, conforme o tipo
  const renderActivity = () => {
    if (!activity) {
      return <Text style={styles.notFound}>Atividade não encontrada.</Text>;
    }

    if (finished) {
      return (
        <ActivityComplete
          onMoreActivities={goBack}
          onGoHome={() => router.navigate("/home")}
        />
      );
    }

    switch (activity.kind) {
      case "breathing":
        return <BreathingExercise onFinish={handleFinish} />;

      case "steps":
        return (
          <GuidedSteps
            steps={activity.steps ?? []}
            color={activity.color}
            onFinish={handleFinish}
          />
        );

      case "gratitude":
        return (
          <GratitudeExercise color={activity.color} onFinish={handleFinish} />
        );
    }
  };

  return (
    <KeyboardAvoidingView
      style={styles.screen}
      behavior={Platform.OS === "ios" ? "padding" : "height"}
    >
      <ScrollView
        contentContainerStyle={[
          styles.container,
          { paddingBottom: insets.bottom + 40 },
        ]}
        keyboardShouldPersistTaps="handled"
        showsVerticalScrollIndicator={false}
      >
        {/* CABEÇALHO */}
        <View style={styles.header}>
          <TouchableOpacity style={styles.backButton} onPress={goBack}
            accessibilityRole="button"
            accessibilityLabel="Voltar"
          >
            <BackArrow />
          </TouchableOpacity>

          <Text style={[headerStyles.title, styles.title]}>
            {activity?.title ?? "Atividade"}
          </Text>

          <HeaderActions />
        </View>

        {renderActivity()}
      </ScrollView>
    </KeyboardAvoidingView>
  );
}
