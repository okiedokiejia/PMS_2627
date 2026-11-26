// Opções de humor (1 = Muito mal, 5 = Muito bem)
// Usadas no seletor de humor e no histórico de registos
export const MOODS = [
  {
    value: 1,
    label: "Muito mal",
    icon: "emoticon-frown-outline",
    color: "#D9534F",
  },
  { value: 2, label: "Mal", icon: "emoticon-sad-outline", color: "#E07A3F" },
  {
    value: 3,
    label: "Razoável",
    icon: "emoticon-neutral-outline",
    color: "#E3C93B",
  },
  { value: 4, label: "Bem", icon: "emoticon-happy-outline", color: "#9CC26A" },
  {
    value: 5,
    label: "Muito bem",
    icon: "emoticon-excited-outline",
    color: "#5DB847",
  },
] as const;

// Opção de humor correspondente a um valor (1 a 5)
export function getMood(value: number) {
  return MOODS.find((mood) => mood.value === value) ?? MOODS[2];
}
