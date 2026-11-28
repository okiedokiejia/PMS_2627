
import { useCallback, useState } from "react";
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  ActivityIndicator,
} from "react-native";
import { router, useFocusEffect } from "expo-router";
import { Ionicons } from "@react-native-vector-icons/ionicons";
import { supabase } from "../lib/supabase";
import HelpButton from "../components/helpButton";
import ProfileAvatar from "../components/profileAvatar";
import { showToast } from "../lib/toast";
import { styles } from "../styles/tabs/goals.styles";
import BackArrow from "../components/backArrow";
import { headerStyles } from "../styles/header.styles";
import { useSafeAreaInsets } from "react-native-safe-area-context";

type Goal = {
  id: string;
  title: string;
};

const GOALS: Goal[] = [
  {
    id: "daily_log",
    title: "Registar o meu dia todos os dias",
  },
  {
    id: "breathing",
    title: "Fazer um exercício de respiração num dia",
  },
  {
    id: "trusted_person",
    title: "Falar com alguém de confiança",
  },
  {
    id: "read_resource",
    title: "Ler um recurso",
  },
  {
    id: "chatbot",
    title: "Conversar 2 horas com o chatbot na semana",
  },
];

// Devolve a segunda-feira da semana atual.
function getWeekStart() {
  const date = new Date();
  const day = date.getDay();
  const difference = day === 0 ? 6 : day - 1;

  date.setDate(date.getDate() - difference);

  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const dayOfMonth = String(date.getDate()).padStart(2, "0");

  return `${year}-${month}-${dayOfMonth}`;
}

export default function Goals() {
  const insets = useSafeAreaInsets();
  const [selectedGoals, setSelectedGoals] = useState<string[]>([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState(false);

  // Carregar as metas guardadas para a semana atual.
  const loadGoals = useCallback(async () => {
    setLoading(true);
    setError(false);

    try {
      const {
        data: { user },
        error: userError,
      } = await supabase.auth.getUser();

      if (userError) throw userError;
      if (!user) throw new Error("Utilizador não autenticado.");

      const { data, error: goalsError } = await supabase
        .from("weekly_goals")
        .select("selected_goals")
        .eq("user_id", user.id)
        .eq("week_start", getWeekStart())
        .maybeSingle();

      if (goalsError) throw goalsError;

      setSelectedGoals(data?.selected_goals ?? []);
    } catch (error) {
      console.error("Erro ao carregar metas:", error);
      setError(true);
    } finally {
      setLoading(false);
    }
  }, []);

  useFocusEffect(
    useCallback(() => {
      void loadGoals();
    }, [loadGoals]),
  );

  // Selecionar ou desselecionar uma meta.
  const toggleGoal = (goalId: string) => {
    if (selectedGoals.includes(goalId)) {
      setSelectedGoals((current) =>
        current.filter((id) => id !== goalId),
      );
      return;
    }

    if (selectedGoals.length >= 3) {
      showToast(
        "Limite de 3 metas",
        "Desmarca uma meta para escolheres outra.",
        "info",
      );
      return;
    }

    setSelectedGoals((current) => [...current, goalId]);
  };

  // Guardar as metas selecionadas no Supabase.
  const handleSave = async () => {
    setSaving(true);

    try {
      const {
        data: { user },
        error: userError,
      } = await supabase.auth.getUser();

      if (userError) throw userError;
      if (!user) throw new Error("Utilizador não autenticado.");

      const { error: saveError } = await supabase
        .from("weekly_goals")
        .upsert(
          {
            user_id: user.id,
            week_start: getWeekStart(),
            selected_goals: selectedGoals,
            updated_at: new Date().toISOString(),
          },
          {
            onConflict: "user_id,week_start",
          },
        );

      if (saveError) throw saveError;

      showToast("Metas guardadas");
    } catch (error) {
      console.error("Erro ao guardar metas:", error);

      showToast(
        "Não foi possível guardar as metas",
        "Verifica a ligação à internet e tenta novamente.",
        "error",
      );
    } finally {
      setSaving(false);
    }
  };

  return (
    <View style={styles.screen}>
      {/* CABEÇALHO FIXO */}
      <View style={styles.header}>
        <TouchableOpacity
          style={styles.backButton}
          onPress={() =>
            router.canGoBack()
              ? router.back()
              : router.replace("/profile")
          }
          accessibilityRole="button"
          accessibilityLabel="Voltar"
        >
          <BackArrow />
        </TouchableOpacity>

        <Text style={[headerStyles.title, styles.headerTitle]}>Metas</Text>

        <HelpButton style={styles.helpButton} />

        <TouchableOpacity
          style={styles.profileButton}
          onPress={() => router.push("/profile")}
          activeOpacity={0.75}
        >
          <ProfileAvatar size={34} />
        </TouchableOpacity>
      </View>

      {/* CONTEÚDO COM SCROLL */}
      <ScrollView
        contentContainerStyle={[
          styles.container,
          { paddingBottom: insets.bottom + 125 },
        ]}
        showsVerticalScrollIndicator={false}
      >
        <Text style={styles.introText}>
          Escolhe até 3 metas para esta semana. Pequenos passos também contam.
        </Text>

        {loading ? (
          <View style={styles.centered}>
            <ActivityIndicator size="large" color="#5886D2" />
          </View>
        ) : error ? (
          <View style={styles.centered}>
            <Ionicons
              name="cloud-offline-outline"
              size={38}
              color="#C0533A"
            />

            <Text style={styles.errorText}>
              Não foi possível carregar as tuas metas.
            </Text>

            <TouchableOpacity
              style={styles.retryButton}
              onPress={() => void loadGoals()}
            >
              <Text style={styles.retryButtonText}>
                Tentar novamente
              </Text>
            </TouchableOpacity>
          </View>
        ) : (
          <>
            <View style={styles.goalsList}>
              {GOALS.map((goal) => {
                const selected = selectedGoals.includes(goal.id);

                return (
                  <TouchableOpacity
                    key={goal.id}
                    style={[
                      styles.goalCard,
                      selected && styles.goalCardSelected,
                    ]}
                    onPress={() => toggleGoal(goal.id)}
                    activeOpacity={0.75}
                  >
                    <View
                      style={[
                        styles.checkbox,
                        selected && styles.checkboxSelected,
                      ]}
                    >
                      {selected && (
                        <Ionicons
                          name="checkmark"
                          size={18}
                          color="#FFFFFF"
                        />
                      )}
                    </View>

                    <Text
                      style={[
                        styles.goalText,
                        selected && styles.goalTextSelected,
                      ]}
                    >
                      {goal.title}
                    </Text>
                  </TouchableOpacity>
                );
              })}
            </View>

            <Text style={styles.selectionCount}>
              {selectedGoals.length} de 3 selecionadas
            </Text>
          </>
        )}
      </ScrollView>

      {/* BOTÃO FIXO NO FUNDO */}
      {!loading && !error && (
        <View style={[styles.footer, { paddingBottom: insets.bottom + 15 }]}>
          <TouchableOpacity
            style={[
              styles.saveButton,
              saving && styles.saveButtonDisabled,
            ]}
            onPress={handleSave}
            disabled={saving}
            activeOpacity={0.8}
          >
            {saving ? (
              <ActivityIndicator color="#FFFFFF" />
            ) : (
              <Text style={styles.saveButtonText}>
                Guardar metas
              </Text>
            )}
          </TouchableOpacity>
        </View>
      )}
    </View>
  );
}
