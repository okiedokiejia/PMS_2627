import {
  createContext,
  useContext,
  useState,
  type Dispatch,
  type ReactNode,
  type SetStateAction,
} from "react";

// Humor de hoje (1 a 5), partilhado entre a página inicial e o "Registar o dia"
type TodayMoodContextValue = {
  mood: number | null;
  setMood: Dispatch<SetStateAction<number | null>>;
};

const TodayMoodContext = createContext<TodayMoodContextValue | null>(null);

export function TodayMoodProvider({ children }: { children: ReactNode }) {
  const [mood, setMood] = useState<number | null>(null);

  return (
    <TodayMoodContext.Provider value={{ mood, setMood }}>
      {children}
    </TodayMoodContext.Provider>
  );
}

// Usar o humor de hoje em qualquer ecrã dentro do TodayMoodProvider
export function useTodayMood() {
  const context = useContext(TodayMoodContext);

  if (!context) {
    throw new Error(
      "useTodayMood tem de ser usado dentro do TodayMoodProvider",
    );
  }

  return context;
}
