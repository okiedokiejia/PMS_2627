import type { Answer } from "./dailyLogs";

// Textos para mostrar as respostas de um registo (ex.: no histórico)

export const STRESS_LABELS = [
  "Muito baixo",
  "Baixo",
  "Moderado",
  "Alto",
  "Muito alto",
] as const;

const SLEEP_LABELS: Record<Answer, string> = {
  yes: "Dormiu bem",
  partial: "Dormiu mais ou menos",
  no: "Dormiu mal",
};

const TIRED_LABELS: Record<Answer, string> = {
  yes: "Sentiu-se cansado/a",
  partial: "Sentiu-se um pouco cansado/a",
  no: "Não se sentiu cansado/a",
};

const SELF_TIME_LABELS: Record<Answer, string> = {
  yes: "Teve tempo para si",
  partial: "Teve algum tempo para si",
  no: "Não teve tempo para si",
};

const HELP_LABELS: Record<Answer, string> = {
  yes: "Teve ajuda a cuidar",
  partial: "Teve alguma ajuda a cuidar",
  no: "Não teve ajuda a cuidar",
};

// Devolve o texto da resposta, ou null se a pergunta não foi respondida
function getLabel(labels: Record<Answer, string>, answer: Answer | null) {
  return answer ? labels[answer] : null;
}

export const getSleepLabel = (answer: Answer | null) =>
  getLabel(SLEEP_LABELS, answer);

export const getTiredLabel = (answer: Answer | null) =>
  getLabel(TIRED_LABELS, answer);

export const getSelfTimeLabel = (answer: Answer | null) =>
  getLabel(SELF_TIME_LABELS, answer);

export const getHelpLabel = (answer: Answer | null) =>
  getLabel(HELP_LABELS, answer);
