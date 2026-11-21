import { useCallback, useState } from "react";
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
  ActivityIndicator,
} from "react-native";
import { router, useFocusEffect } from "expo-router";
import { Ionicons } from "@react-native-vector-icons/ionicons";
import HeaderActions from "../../components/headerActions";
import SegmentedControl from "../../components/segmentedControl";
import StatCard from "../../components/statCard";
import { getLogsSince, type DailyLog } from "../../lib/dailyLogs";
import {
  formatAverage,
  getChartData,
  getHabits,
  getHighStressStreak,
  getPatterns,
  getPeriodStartDate,
  getSummary,
  MIN_LOGS_FOR_PATTERNS,
  type Period,
} from "../../lib/progressStats";
import SectionCard from "../../components/sectionCard";
import LineChart from "../../components/lineChart";
import HabitBar from "../../components/habitBar";
import InsightCard from "../../components/insightCard";
import StressAlertCard from "../../components/stressAlertCard";

const PERIOD_OPTIONS = [
  { value: "week", label: "Semana" },
  { value: "month", label: "Mês" },
  { value: "fiveMonths", label: "5 meses" },
] as const;

export default function Progress() {
  // Período escolhido e registos desse período
  const [period, setPeriod] = useState<Period>("week");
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
          setLogs(data);
        } catch {
          setError(true);
        } finally {
          setLoading(false);
        }
      };

      void loadLogs();
    }, [period]),
  );

  const summary = getSummary(logs, period);
  const chartData = getChartData(logs, period);
  const habits = getHabits(logs);
  const patterns = getPatterns(logs);
  const stressStreak = getHighStressStreak(logs);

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
            Não foi possível carregar a tua evolução. Verifica a ligação e tenta
            novamente.
          </Text>
        </View>
      );
    }

    if (logs.length === 0) {
      return (
        <View style={styles.centered}>
          <Ionicons name="stats-chart-outline" size={44} color="#5886D2" />
          <Text style={styles.emptyText}>
            Ainda não tens registos neste período. Regista o teu dia para
            começares a ver a tua evolução.
          </Text>

          <TouchableOpacity
            style={styles.button}
            onPress={() => router.navigate("/daily-log")}
          >
            <Text style={styles.buttonText}>Registar o meu dia</Text>
          </TouchableOpacity>
        </View>
      );
    }

    return (
      <>
        {/* RESUMO DO PERÍODO */}
        <View style={styles.statsRow}>
          <StatCard
            label="Humor médio"
            value={formatAverage(summary.averageMood)}
            color="#4E8A2E"
            backgroundColor="#E3EDCF"
          />
          <StatCard
            label="Stress médio"
            value={formatAverage(summary.averageStress)}
            color="#C0533A"
            backgroundColor="#F3DCD5"
          />
          <StatCard
            label="Registos"
            value={`${summary.logCount}/${summary.totalDays}`}
            color="#B8901F"
            backgroundColor="#FAF5DC"
          />
        </View>
      </>
    );
  };

  return (
    <ScrollView contentContainerStyle={styles.container}>
      {/* CABEÇALHO */}
      <View style={styles.header}>
        <Text style={styles.title}>Evolução</Text>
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

      {/* ALERTA DE STRESS ELEVADO (3 ou mais dias seguidos) */}
      {stressStreak >= 3 && (
        <StressAlertCard
          days={stressStreak}
          onChat={() => router.navigate("/chat")}
        />
      )}

      {/* GRÁFICO HUMOR E STRESS */}
      <SectionCard title="Humor e stress">
        <LineChart
          labels={chartData.labels}
          series={[
            { label: "Humor", color: "#5E9E3A", values: chartData.mood },
            { label: "Stress", color: "#C0533A", values: chartData.stress },
          ]}
        />

        <Text style={styles.chartCaption}>
          Escala de 1 a 5. No humor, mais alto é melhor; no stress, mais alto é
          pior.
          {period === "fiveMonths" && " Cada ponto é a média de uma semana."}
        </Text>
      </SectionCard>

      {/* HÁBITOS */}
      <SectionCard title="Os teus hábitos">
        {habits.map((habit) => (
          <HabitBar
            key={habit.label}
            label={habit.label}
            percentage={habit.percentage}
          />
        ))}
      </SectionCard>

      {/* PADRÕES */}
      <InsightCard
        title="Padrões identificados"
        insights={patterns}
        emptyMessage={
          logs.length < MIN_LOGS_FOR_PATTERNS
            ? `Precisamos de pelo menos ${MIN_LOGS_FOR_PATTERNS} registos para encontrar padrões. Continua a registar o teu dia!`
            : "Ainda não encontrámos padrões claros neste período. Experimenta ver um período maior."
        }
      />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flexGrow: 1,
    padding: 25,
    paddingTop: 60,
    backgroundColor: "#FFFFFF",
  },

  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 20,
  },

  title: {
    fontSize: 24,
    fontWeight: "bold",
    color: "#000000",
  },

  periodSelector: {
    marginBottom: 20,
  },

  statsRow: {
    flexDirection: "row",
    gap: 10,
    marginBottom: 20,
  },

  chartCaption: {
    fontSize: 12,
    color: "#777777",
    lineHeight: 18,
    marginTop: 10,
  },

  centered: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    gap: 15,
    paddingVertical: 40,
  },

  emptyText: {
    fontSize: 15,
    color: "#777777",
    textAlign: "center",
    lineHeight: 22,
  },

  button: {
    backgroundColor: "#5886D2",
    paddingVertical: 14,
    paddingHorizontal: 30,
    borderRadius: 30,
    marginTop: 5,
  },

  buttonText: {
    color: "#FFFFFF",
    fontSize: 16,
    fontWeight: "bold",
  },
});
