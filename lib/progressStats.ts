import type { DailyLog } from "./dailyLogs";
import { getDateStringDaysAgo } from "./date";

// Períodos disponíveis no ecrã Evolução
export type Period = "week" | "month" | "fiveMonths";

// Número de dias de cada período
export const PERIOD_DAYS: Record<Period, number> = {
  week: 7,
  month: 30,
  fiveMonths: 150,
};

// Primeiro dia do período (ex.: semana = hoje e os 6 dias anteriores)
export function getPeriodStartDate(period: Period) {
  return getDateStringDaysAgo(PERIOD_DAYS[period] - 1);
}

// Média de uma lista de números (null se a lista estiver vazia)
export function average(values: number[]) {
  if (values.length === 0) {
    return null;
  }

  const sum = values.reduce((total, value) => total + value, 0);
  return sum / values.length;
}

// Formatar uma média com uma casa decimal (ex.: 3.2 -> "3,2")
export function formatAverage(value: number | null) {
  return value === null ? "-" : value.toFixed(1).replace(".", ",");
}

// Resumo do período: médias e número de registos
export function getSummary(logs: DailyLog[], period: Period) {
  return {
    averageMood: average(logs.map((log) => log.mood)),
    averageStress: average(logs.map((log) => log.stress)),
    logCount: logs.length,
    totalDays: PERIOD_DAYS[period],
  };
}
