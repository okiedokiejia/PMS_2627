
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
import { styles } from "../styles/tabs/goals.styles";

type GoalLog = {
  log_date: string;
  self_time: string | null;
  slept_well: string | null;
};

function formatDate(date: Date) {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");

  return `${year}-${month}-${day}`;
}

const WEEKLY_TARGET = 5;

export default function Goals() {
  const [logs, setLogs] = useState<GoalLog[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  useFocusEffect(
    useCallback(() => {
      const loadLogs = async () => {
        setLoading(true);
        setError(false);

        try {
          const today = new Date();
          const startDate = new Date();
          startDate.setDate(today.getDate() - 6);

          const { data, error } = await supabase
            .from("daily_logs")
            .select("log_date, self_time, slept_well")
            .gte("log_date", formatDate(startDate))
            .lte("log_date", formatDate(today))
            .order("log_date", { ascending: true });

          if (error) {
            throw error;
          }

          setLogs(data ?? []);
        } catch (error) {
          console.error("Erro ao carregar metas:", error);
          setError(true);
        } finally {
          setLoading(false);
        }
      };

      void loadLogs();
    }, []),
  );

  const selfTimeDays = logs.filter(
    (log) => log.self_time === "yes",
  ).length;

  const sleepDays = logs.filter(
    (log) => log.slept_well === "yes",
  ).length;

  const getPercentage = (completed: number) =>
    Math.min((completed / WEEKLY_TARGET) * 100, 100);

  const renderGoal = (
    icon: "cafe-outline" | "moon-outline",
    title: string,
    description: string,
    completed: number,
    color: string,
  ) => {
    const percentage = getPercentage(completed);
    const reached = completed >= WEEKLY_TARGET;

    return (
      <View style={styles.goalCard}>
        <View style={styles.goalHeader}>
          <View style={[styles.goalIcon, { backgroundColor: `${color}18` }]}>
            <Ionicons name={icon} size={25} color={color} />
          </View>

          <View style={styles.goalInfo}>
            <Text style={styles.goalTitle}>{title}</Text>
            <Text style={styles.goalDescription}>{description}</Text>
          </View>
        </View>

        <View style={styles.progressInfo}>
          <Text style={styles.progressText}>
            {completed}/{WEEKLY_TARGET} dias
          </Text>

          <Text style={styles.progressPercentage}>
            {Math.round(percentage)}%
          </Text>
        </View>

        <View style={styles.progressBackground}>
          <View
            style={[
              styles.progressFill,
              {
                width: `${percentage}%`,
                backgroundColor: color,
              },
            ]}
          />
        </View>

        <View style={styles.goalFooter}>
          <Ionicons
            name={reached ? "checkmark-circle" : "information-circle-outline"}
            size={16}
            color={reached ? "#4E8A2E" : "#777777"}
          />

          <Text
            style={[styles.goalFooterText, reached && styles.completedText]}
          >
            {reached
              ? "Objetivo semanal alcançado!"
              : "Continua a cuidar de ti, ao teu ritmo."}
          </Text>
        </View>
      </View>
    );
  };

  return (
    <View style={styles.screen}>
      {/* CABEÇALHO FIXO */}
      <View style={styles.header}>
        <TouchableOpacity
          style={styles.backButton}
          onPress={() =>
            router.canGoBack() ? router.back() : router.replace("/profile")
          }
        >
          <Ionicons name="arrow-back" size={30} color="#000000" />
        </TouchableOpacity>

        <Text style={styles.backTitle}>As minhas metas</Text>
      </View>

      {/* APENAS ESTA PARTE FAZ SCROLL */}
      <ScrollView
        style={styles.scrollView}
        contentContainerStyle={styles.container}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.intro}>
          <View style={styles.introIcon}>
            <Ionicons name="heart-outline" size={30} color="#5886D2" />
          </View>

          <Text style={styles.introTitle}>
            Não te esqueças de cuidar de ti.
          </Text>

          <Text style={styles.introText}>
            Pequenos momentos de autocuidado também fazem a diferença. Acompanha
            os teus hábitos e dá valor a cada pequeno passo.
          </Text>
        </View>

        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>Objetivos semanais</Text>
          <Text style={styles.periodLabel}>Últimos 7 dias</Text>
        </View>

        {loading ? (
          <View style={styles.centered}>
            <ActivityIndicator size="large" color="#5886D2" />
          </View>
        ) : error ? (
          <View style={styles.centered}>
            <Ionicons name="cloud-offline-outline" size={40} color="#C0533A" />

            <Text style={styles.emptyText}>
              Não foi possível carregar as tuas metas. Verifica a ligação e
              tenta novamente.
            </Text>

            <TouchableOpacity
              style={styles.retryButton}
              onPress={() => router.replace("/goals")}
            >
              <Text style={styles.retryButtonText}>Tentar novamente</Text>
            </TouchableOpacity>
          </View>
        ) : (
          <>
            {renderGoal(
              "cafe-outline",
              "Dedicar tempo a mim",
              "Reservar momentos para fazer algo por ti.",
              selfTimeDays,
              "#5886D2",
            )}

            {renderGoal(
              "moon-outline",
              "Cuidar do meu descanso",
              "Dar prioridade ao descanso e ao sono.",
              sleepDays,
              "#8A72B8",
            )}

            {logs.length === 0 && (
              <View style={styles.emptyCard}>
                <Ionicons name="calendar-outline" size={30} color="#5886D2" />

                <Text style={styles.emptyTitle}>
                  Ainda não tens registos esta semana.
                </Text>

                <Text style={styles.emptyText}>
                  Regista o teu dia para começares a acompanhar os teus hábitos
                  e o teu progresso.
                </Text>

                <TouchableOpacity
                  style={styles.registerButton}
                  onPress={() => router.navigate("/daily-log")}
                >
                  <Text style={styles.registerButtonText}>
                    Registar o meu dia
                  </Text>
                </TouchableOpacity>
              </View>
            )}

            <Text style={styles.note}>
              O progresso é calculado automaticamente com base nas respostas dos
              teus registos diários. Só os dias em que respondeste "Sim" contam
              para estes objetivos.
            </Text>
          </>
        )}
      </ScrollView>
    </View>
  );
}
