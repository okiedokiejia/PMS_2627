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

// Valores de stress dos registos que o têm (os registos só de humor não têm)
function getStressValues(logs: DailyLog[]) {
  return logs
    .map((log) => log.stress)
    .filter((stress): stress is number => stress !== null);
}

// Formatar uma média com uma casa decimal (ex.: 3.2 -> "3,2")
export function formatAverage(value: number | null) {
  return value === null ? "-" : value.toFixed(1).replace(".", ",");
}

// Resumo do período: médias e número de registos
export function getSummary(logs: DailyLog[], period: Period) {
  return {
    averageMood: average(logs.map((log) => log.mood)),
    averageStress: average(getStressValues(logs)),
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
    chartData.stress.push(average(getStressValues(groupLogs)));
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

// HABITOS

// Percentagem de respostas "Sim" a uma pergunta (null se ninguém respondeu)
function getYesPercentage(answers: (string | null)[]) {
  const answered = answers.filter((answer) => answer !== null);

  if (answered.length === 0) {
    return null;
  }

  const yesCount = answered.filter((answer) => answer === "yes").length;
  return Math.round((yesCount / answered.length) * 100);
}

// Hábitos do período (percentagem de dias com resposta "Sim")
export function getHabits(logs: DailyLog[]) {
  return [
    {
      label: "Noites bem dormidas",
      percentage: getYesPercentage(logs.map((log) => log.sleptWell)),
    },
    {
      label: "Dias com tempo para ti",
      percentage: getYesPercentage(logs.map((log) => log.selfTime)),
    },
    {
      label: "Dias com ajuda a cuidar",
      percentage: getYesPercentage(logs.map((log) => log.hadHelp)),
    },
  ];
}

// PADROES

// Número mínimo de registos para procurar padrões
export const MIN_LOGS_FOR_PATTERNS = 7;

// Diferença mínima entre médias para considerar que há um padrão
const PATTERN_THRESHOLD = 0.75;

// Mínimo de registos em cada grupo comparado
const MIN_GROUP_SIZE = 2;

// Expressões para os dias da semana (0 = domingo)
const WEEKDAY_PHRASES = [
  "aos domingos",
  "às segundas-feiras",
  "às terças-feiras",
  "às quartas-feiras",
  "às quintas-feiras",
  "às sextas-feiras",
  "aos sábados",
];

// Diferença entre a média de dois grupos (null se algum for pequeno demais)
function compareGroups(groupA: number[], groupB: number[]) {
  if (groupA.length < MIN_GROUP_SIZE || groupB.length < MIN_GROUP_SIZE) {
    return null;
  }

  return average(groupA)! - average(groupB)!;
}

// Dia da semana com o stress mais alto (se for claramente acima da média)
function findStressfulWeekday(logs: DailyLog[]) {
  const overallStress = average(getStressValues(logs));

  if (overallStress === null) {
    return null;
  }
  let worstDay: number | null = null;
  let worstAverage = 0;

  for (let weekday = 0; weekday < 7; weekday++) {
    const dayStress = getStressValues(
      logs.filter((log) => parseDateString(log.date).getDay() === weekday),
    );

    if (dayStress.length < MIN_GROUP_SIZE) {
      continue;
    }

    const dayAverage = average(dayStress)!;

    if (dayAverage > worstAverage) {
      worstAverage = dayAverage;
      worstDay = weekday;
    }
  }

  if (worstDay === null || worstAverage - overallStress < PATTERN_THRESHOLD) {
    return null;
  }

  return worstDay;
}

// Padrões encontrados nos registos (frases para mostrar ao utilizador)
export function getPatterns(logs: DailyLog[]) {
  if (logs.length < MIN_LOGS_FOR_PATTERNS) {
    return [];
  }

  const patterns: string[] = [];

  // 1. Dia da semana com mais stress
  const weekday = findStressfulWeekday(logs);
  if (weekday !== null) {
    patterns.push(`O teu stress é mais elevado ${WEEKDAY_PHRASES[weekday]}.`);
  }

  // 2. Sono e humor
  const sleepDifference = compareGroups(
    logs.filter((log) => log.sleptWell === "yes").map((log) => log.mood),
    logs.filter((log) => log.sleptWell === "no").map((log) => log.mood),
  );
  if (sleepDifference !== null && sleepDifference >= PATTERN_THRESHOLD) {
    patterns.push("Nos dias em que dormes bem, o teu humor é mais alto.");
  }

  // 3. Ajuda e stress
  const helpDifference = compareGroups(
    getStressValues(logs.filter((log) => log.hadHelp === "no")),
    getStressValues(logs.filter((log) => log.hadHelp === "yes")),
  );
  if (helpDifference !== null && helpDifference >= PATTERN_THRESHOLD) {
    patterns.push(
      "Nos dias em que tens ajuda a cuidar, o teu stress é mais baixo.",
    );
  }

  // 4. Tempo para si e humor
  const selfTimeDifference = compareGroups(
    logs.filter((log) => log.selfTime === "yes").map((log) => log.mood),
    logs.filter((log) => log.selfTime === "no").map((log) => log.mood),
  );
  if (selfTimeDifference !== null && selfTimeDifference >= PATTERN_THRESHOLD) {
    patterns.push("Quando tens tempo para ti, o teu humor melhora.");
  }

  return patterns;
}

// ALERTA DE STRESS

// Nível de stress a partir do qual é considerado elevado (4 = Alto)
const HIGH_STRESS_LEVEL = 4;

// Número de dias seguidos com stress elevado, a contar de hoje (ou de ontem,
// se ainda não houver registo hoje). Um dia sem registo interrompe a contagem
export function getHighStressStreak(logs: DailyLog[]) {
  const logsByDate = new Map(logs.map((log) => [log.date, log]));

  // Começar hoje, ou ontem se hoje ainda não tem stress registado
  // (por exemplo, se só o humor foi guardado na página inicial)
  const todayStress = logsByDate.get(getDateStringDaysAgo(0))?.stress ?? null;
  let daysAgo = todayStress !== null ? 0 : 1;
  let streak = 0;

  while (true) {
    const log = logsByDate.get(getDateStringDaysAgo(daysAgo));

    if (!log || log.stress === null || log.stress < HIGH_STRESS_LEVEL) {
      return streak;
    }

    streak++;
    daysAgo++;
  }
}
