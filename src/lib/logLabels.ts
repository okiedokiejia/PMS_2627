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
  yes: "Dormiste bem",
  partial: "Dormiste mais ou menos",
  no: "Dormiste mal",
};

const TIRED_LABELS: Record<Answer, string> = {
  yes: "Sentiste-te cansado/a",
  partial: "Sentiste-te um pouco cansado/a",
  no: "Não te sentiste cansado/a",
};

const SELF_TIME_LABELS: Record<Answer, string> = {
  yes: "Tiveste tempo para ti",
  partial: "Tiveste algum tempo para ti",
  no: "Não tiveste tempo para ti",
};

const HELP_LABELS: Record<Answer, string> = {
  yes: "Tiveste ajuda a cuidar",
  partial: "Tiveste alguma ajuda a cuidar",
  no: "Não tiveste ajuda a cuidar",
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
