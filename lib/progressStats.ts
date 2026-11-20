import type { DailyLog } from "./dailyLogs";
import {
  getDateStringDaysAgo,
  parseDateString,
  WEEKDAY_NAMES,
  MONTH_NAMES,
} from "./date";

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

// Dados do gráfico: um valor por ponto (null quando não há registo)
export type ChartData = {
  labels: string[];
  mood: (number | null)[];
  stress: (number | null)[];
};

// Lista de datas do período, da mais antiga para a mais recente
function getPeriodDates(period: Period) {
  const days = PERIOD_DAYS[period];
  const dates: string[] = [];

  for (let daysAgo = days - 1; daysAgo >= 0; daysAgo--) {
    dates.push(getDateStringDaysAgo(daysAgo));
  }

  return dates;
}

// Preparar os dados do gráfico
// Semana e mês: um ponto por dia. 5 meses: um ponto por semana (média).
export function getChartData(logs: DailyLog[], period: Period): ChartData {
  const logsByDate = new Map(logs.map((log) => [log.date, log]));
  const dates = getPeriodDates(period);

  // Agrupar os dias: 1 dia por ponto, ou 7 dias por ponto nos 5 meses
  const groupSize = period === "fiveMonths" ? 7 : 1;
  const groups: string[][] = [];

  for (let i = 0; i < dates.length; i += groupSize) {
    groups.push(dates.slice(i, i + groupSize));
  }

  const chartData: ChartData = { labels: [], mood: [], stress: [] };

  groups.forEach((group, index) => {
    const groupLogs = group
      .map((date) => logsByDate.get(date))
      .filter((log): log is DailyLog => log !== undefined);

    chartData.mood.push(average(groupLogs.map((log) => log.mood)));
    chartData.stress.push(average(groupLogs.map((log) => log.stress)));
    chartData.labels.push(getChartLabel(period, group[0], index, groups));
  });

  return chartData;
}

// Texto por baixo de cada ponto do gráfico ("" = sem texto)
function getChartLabel(
  period: Period,
  date: string,
  index: number,
  groups: string[][],
) {
  const current = parseDateString(date);

  // Semana: dia da semana (Seg, Ter, ...)
  if (period === "week") {
    return WEEKDAY_NAMES[current.getDay()];
  }

  // Mês: dia/mês, uma vez por semana
  if (period === "month") {
    return index % 7 === 0
      ? `${current.getDate()}/${current.getMonth() + 1}`
      : "";
  }

  // 5 meses: nome do mês, quando muda
  const previousMonth =
    index > 0 ? parseDateString(groups[index - 1][0]).getMonth() : -1;

  return current.getMonth() !== previousMonth
    ? MONTH_NAMES[current.getMonth()]
    : "";
}
