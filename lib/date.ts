// Data de hoje formatada
export function getFormattedToday() {
  const today = new Date().toLocaleDateString("pt-PT", {
    weekday: "long",
    day: "numeric",
    month: "long",
  });

  return today.charAt(0).toUpperCase() + today.slice(1);
}
