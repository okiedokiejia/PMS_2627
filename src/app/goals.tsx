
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
import ProfileAvatar from "../components/profileAvatar";
import CustomAlert from "../components/customAlert";
import { styles } from "../styles/tabs/goals.styles";

type Goal = {
  id: string;
  title: string;
};

type AlertType = "success" | "error" | "info";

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
  const [selectedGoals, setSelectedGoals] = useState<string[]>([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState(false);

  const [alertData, setAlertData] = useState<{
    visible: boolean;
    title: string;
    message: string;
    type: AlertType;
  }>({
    visible: false,
    title: "",
    message: "",
    type: "info",
  });

  const showAlert = (
    title: string,
    message: string,
    type: AlertType,
  ) => {
    setAlertData({
      visible: true,
      title,
      message,
      type,
    });
  };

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
      showAlert(
        "Limite de metas",
        "Só podes selecionar até 3 metas por semana.",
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

      showAlert(
        "Metas guardadas!",
        "As tuas metas para esta semana foram guardadas com sucesso.",
        "success",
      );
    } catch (error) {
      console.error("Erro ao guardar metas:", error);

      showAlert(
        "Erro ao guardar",
        "Não foi possível guardar as tuas metas. Verifica a ligação e tenta novamente.",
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
        >
          <Ionicons name="arrow-back" size={26} color="#222222" />
        </TouchableOpacity>

        <Text style={styles.headerTitle}>Metas</Text>

        <TouchableOpacity
          style={styles.helpButton}
          onPress={() => router.push("/ajuda")}
          activeOpacity={0.75}
        >
          <Text style={styles.helpButtonText}>Ajuda</Text>
        </TouchableOpacity>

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
        contentContainerStyle={styles.container}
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
        <View style={styles.footer}>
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

      {/* CONFIRMAÇÕES PERSONALIZADAS */}
      <CustomAlert
        visible={alertData.visible}
        title={alertData.title}
        message={alertData.message}
        type={alertData.type}
        onClose={() =>
          setAlertData((current) => ({
            ...current,
            visible: false,
          }))
        }
      />
    </View>
  );
}
