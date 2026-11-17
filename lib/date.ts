// Data de hoje formatada
export function getFormattedToday() {
  const today = new Date().toLocaleDateString("pt-PT", {
    weekday: "long",
    day: "numeric",
    month: "long",
  });

  return today.charAt(0).toUpperCase() + today.slice(1);
}

// Data de hoje no formato da base de dados (ex: 2026-11-17), na hora local
export function getTodayDateString() {
  const today = new Date();
  const year = today.getFullYear();
  const month = String(today.getMonth() + 1).padStart(2, "0");
  const day = String(today.getDate()).padStart(2, "0");

  return `${year}-${month}-${day}`;
}
