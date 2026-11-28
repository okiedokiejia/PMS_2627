import { useCallback, useState } from "react";
import {
  View,
  Text,
  TouchableOpacity,
  ScrollView,
  ActivityIndicator,
} from "react-native";
import { router, useFocusEffect } from "expo-router";
import { Ionicons } from "@react-native-vector-icons/ionicons";
import HeaderActions from "../components/headerActions";
import SegmentedControl from "../components/segmentedControl";
import HistoryItem from "../components/historyItem";
import { getLogsSince, type DailyLog } from "../lib/dailyLogs";
import { getPeriodStartDate } from "../lib/progressStats";
import { getTodayDateString } from "../lib/date";
import { styles } from "../styles/tabs/history.styles";
import BackArrow from "../components/backArrow";
import { headerStyles } from "../styles/header.styles";
import { useSafeAreaInsets } from "react-native-safe-area-context";

type HistoryPeriod = "week" | "month";

const PERIOD_OPTIONS = [
  { value: "week", label: "Esta semana" },
  { value: "month", label: "Este mês" },
] as const;

export default function History() {
  const insets = useSafeAreaInsets();
  // Período escolhido e registos desse período
  const [period, setPeriod] = useState<HistoryPeriod>("week");
  const [logs, setLogs] = useState<DailyLog[]>([]);

  // Estados de carregamento e erro
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  // Carregar os registos sempre que o ecrã fica visível ou o período muda
  useFocusEffect(
    useCallback(() => {
      const loadLogs = async () => {
        setLoading(true);
        setError(false);

        try {
          const data = await getLogsSince(getPeriodStartDate(period));

          // Mostrar do mais recente para o mais antigo
          setLogs([...data].reverse());
        } catch {
          setError(true);
        } finally {
          setLoading(false);
        }
      };

      void loadLogs();
    }, [period]),
  );

  const today = getTodayDateString();

  // Conteúdo principal, conforme o estado
  const renderContent = () => {
    if (loading) {
      return (
        <View style={styles.centered}>
          <ActivityIndicator size="large" color="#5886D2" />
        </View>
      );
    }

    if (error) {
      return (
        <View style={styles.centered}>
          <Ionicons name="cloud-offline-outline" size={44} color="#C0533A" />
          <Text style={styles.emptyText}>
            Não foi possível carregar o histórico. Verifica a ligação à
            internet e tenta novamente.
          </Text>
        </View>
      );
    }

    if (logs.length === 0) {
      return (
        <View style={styles.centered}>
          <Ionicons name="calendar-outline" size={44} color="#5886D2" />
          <Text style={styles.emptyText}>
            Ainda não tens registos neste período.
          </Text>

          <TouchableOpacity
            style={styles.button}
            onPress={() =>
              router.navigate({
                pathname: "/daily-log",
                params: { from: "/history" },
              })
            }
          >
            <Text style={styles.buttonText}>Registar o meu dia</Text>
          </TouchableOpacity>
        </View>
      );
    }

    return (
      <>
        <Text style={styles.countText}>
          {logs.length} {logs.length === 1 ? "registo" : "registos"}
        </Text>

        {logs.map((log) => (
          <HistoryItem
            key={log.date}
            log={log}
            onEdit={
              log.date === today
                ? () =>
                    router.navigate({
                      pathname: "/daily-log",
                      params: { from: "/history" },
                    })
                : undefined
            }
          />
        ))}
      </>
    );
  };

  return (
    <ScrollView
      style={styles.screen}
      contentContainerStyle={[
        styles.container,
        { paddingBottom: insets.bottom + 40 },
      ]}
      showsVerticalScrollIndicator={false}
    >
      {/* CABEÇALHO */}
      <View style={styles.header}>
        <TouchableOpacity
          style={styles.backButton}
          onPress={() =>
            router.canGoBack() ? router.back() : router.replace("/home")
          }
          accessibilityRole="button"
          accessibilityLabel="Voltar"
        >
          <BackArrow />
        </TouchableOpacity>

        <Text style={[headerStyles.title, styles.title]}>Histórico</Text>

        <HeaderActions />
      </View>

      {/* PERÍODO */}
      <View style={styles.periodSelector}>
        <SegmentedControl
          segments={PERIOD_OPTIONS}
          selectedValue={period}
          onSelect={setPeriod}
        />
      </View>

      {renderContent()}
    </ScrollView>
  );
}
