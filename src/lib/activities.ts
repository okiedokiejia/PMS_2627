import type { ComponentProps } from "react";
import type { Ionicons } from "@react-native-vector-icons/ionicons";

type IconName = ComponentProps<typeof Ionicons>["name"];

// Um passo de uma atividade guiada (seconds = tempo sugerido, opcional)
export type ActivityStep = {
  title: string;
  text: string;
  seconds?: number;
};

// Tipos de atividade: cada um tem o seu ecrã
// - breathing: círculo animado de respiração
// - steps: passos guiados, um de cada vez
// - gratitude: escrever 3 coisas boas do dia
export type ActivityKind = "breathing" | "steps" | "gratitude";

export type Activity = {
  id: string;
  title: string;
  description: string;
  category: string;
  durationLabel: string;
  icon: IconName;
  color: string;
  backgroundColor: string;
  kind: ActivityKind;
  steps?: ActivityStep[];
};

export const ACTIVITIES: Activity[] = [
  {
    id: "breathing",
    title: "Respiração 5-5-5",
    description:
      "Inspira, segura e expira durante 5 segundos cada. Ajuda a acalmar o corpo e a mente.",
    category: "Relaxamento",
    durationLabel: "2 min",
    icon: "leaf-outline",
    color: "#5886D2",
    backgroundColor: "#E3EBF8",
    kind: "breathing",
  },
  {
    id: "muscle-relaxation",
    title: "Relaxamento muscular",
    description:
      "Contrai e solta cada parte do corpo, para libertar a tensão acumulada.",
    category: "Relaxamento",
    durationLabel: "5 min",
    icon: "body-outline",
    color: "#5886D2",
    backgroundColor: "#E3EBF8",
    kind: "steps",
    steps: [
      {
        title: "Prepara-te",
        text: "Senta-te ou deita-te numa posição confortável. Fecha os olhos, se quiseres, e respira fundo duas vezes.",
        seconds: 20,
      },
      {
        title: "Mãos e braços",
        text: "Fecha as mãos com força e contrai os braços durante 5 segundos. Depois solta tudo de uma vez e sente a diferença.",
        seconds: 15,
      },
      {
        title: "Ombros",
        text: "Sobe os ombros em direção às orelhas e mantém 5 segundos. Deixa-os cair devagar.",
        seconds: 15,
      },
      {
        title: "Rosto",
        text: "Aperta os olhos e franze a testa durante 5 segundos. Depois relaxa o rosto e a mandíbula.",
        seconds: 15,
      },
      {
        title: "Pernas e pés",
        text: "Estica as pernas e puxa as pontas dos pés para ti durante 5 segundos. Solta e deixa as pernas ficarem pesadas.",
        seconds: 15,
      },
      {
        title: "Corpo inteiro",
        text: "Respira devagar e repara como o corpo está agora. Fica assim alguns segundos antes de voltares ao teu dia.",
        seconds: 30,
      },
    ],
  },
  {
    id: "grounding",
    title: "Exercício 5-4-3-2-1",
    description:
      "Usa os sentidos para voltar ao momento presente quando os pensamentos não param.",
    category: "Atenção plena",
    durationLabel: "3 min",
    icon: "eye-outline",
    color: "#5886D2",
    backgroundColor: "#E3EBF8",
    kind: "steps",
    steps: [
      {
        title: "5 coisas que vês",
        text: "Olha à tua volta e repara em 5 coisas que consegues ver. Diz o nome de cada uma, em voz alta ou em pensamento.",
      },
      {
        title: "4 coisas que podes tocar",
        text: "Repara em 4 coisas que consegues sentir: a roupa, a cadeira, o chão debaixo dos pés, o telemóvel na mão...",
      },
      {
        title: "3 coisas que ouves",
        text: "Fica em silêncio e escuta. Que 3 sons consegues ouvir agora?",
      },
      {
        title: "2 coisas que cheiras",
        text: "Repara em 2 cheiros à tua volta. Se não sentires nenhum, pensa em 2 cheiros de que gostas.",
      },
      {
        title: "1 coisa que saboreias",
        text: "Repara num sabor na tua boca, ou pensa num sabor de que gostes. Respira fundo uma última vez.",
      },
    ],
  },
  {
    id: "stretching",
    title: "Pausa de alongamento",
    description:
      "Alguns movimentos simples para aliviar o corpo, que se podem fazer em qualquer sítio.",
    category: "Movimento",
    durationLabel: "2 min",
    icon: "accessibility-outline",
    color: "#5886D2",
    backgroundColor: "#E3EBF8",
    kind: "steps",
    steps: [
      {
        title: "Pescoço",
        text: "Inclina a cabeça devagar para o lado direito e depois para o esquerdo. Faz movimentos lentos, sem forçar.",
        seconds: 20,
      },
      {
        title: "Ombros",
        text: "Faz círculos com os ombros, 5 vezes para trás e 5 vezes para a frente.",
        seconds: 20,
      },
      {
        title: "Braços para cima",
        text: "Junta as mãos e estica os braços acima da cabeça, como se quisesses tocar no teto.",
        seconds: 20,
      },
      {
        title: "Tronco",
        text: "Sentado/a, roda o tronco devagar para a direita e depois para a esquerda, com as costas direitas.",
        seconds: 20,
      },
      {
        title: "Mãos e pulsos",
        text: "Abre e fecha as mãos algumas vezes e roda os pulsos devagar.",
        seconds: 20,
      },
      {
        title: "Respira",
        text: "Para terminar, inspira fundo pelo nariz e expira devagar pela boca, 3 vezes.",
        seconds: 20,
      },
    ],
  },
  {
    id: "gratitude",
    title: "Escrita de gratidão",
    description: "Escreve 3 coisas boas do teu dia, mesmo que sejam pequenas.",
    category: "Reflexão",
    durationLabel: "3 min",
    icon: "heart-outline",
    color: "#5886D2",
    backgroundColor: "#E3EBF8",
    kind: "gratitude",
  },
];

// Procurar uma atividade pelo id (null se não existir)
export function getActivity(id: string) {
  return ACTIVITIES.find((activity) => activity.id === id) ?? null;
}
