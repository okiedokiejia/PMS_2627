// Data de hoje formatada
export function getFormattedToday() {
  const today = new Date().toLocaleDateString("pt-PT", {
    weekday: "long",
    day: "numeric",
    month: "long",
  });

  return today.charAt(0).toUpperCase() + today.slice(1);
}

// Converter uma data para o formato da base de dados (ex.: "2026-11-17"), na hora local
export function toDateString(date: Date) {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");

  return `${year}-${month}-${day}`;
}

// Data de hoje no formato da base de dados
export function getTodayDateString() {
  return toDateString(new Date());
}

// Data de há N dias no formato da base de dados (0 = hoje)
export function getDateStringDaysAgo(days: number) {
  const date = new Date();
  date.setDate(date.getDate() - days);

  return toDateString(date);
}

// Converter "2026-11-17" para Date, na hora local
export function parseDateString(dateString: string) {
  const [year, month, day] = dateString.split("-").map(Number);
  return new Date(year, month - 1, day);
}

// Nomes curtos dos dias da semana e dos meses
export const WEEKDAY_NAMES = ["Dom", "Seg", "Ter", "Qua", "Qui", "Sex", "Sáb"];
export const MONTH_NAMES = [
  "jan",
  "fev",
  "mar",
  "abr",
  "mai",
  "jun",
  "jul",
  "ago",
  "set",
  "out",
  "nov",
  "dez",
];
