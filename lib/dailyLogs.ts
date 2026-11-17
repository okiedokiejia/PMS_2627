import { supabase } from "./supabase";
import { getTodayDateString } from "./date";

// Respostas possíveis às perguntas de sim/não
export type Answer = "yes" | "partial" | "no";

// Dados preenchidos no ecrã "Registar o dia"
export type DailyLogInput = {
  mood: number;
  stress: number;
  sleptWell: Answer | null;
  feltTired: Answer | null;
  selfTime: Answer | null;
  hadHelp: Answer | null;
  note: string;
};

// Buscar o registo de hoje (ou null se ainda não existir)
export async function getTodayLog(): Promise<DailyLogInput | null> {
  const { data, error } = await supabase
    .from("daily_logs")
    .select("mood, stress, slept_well, felt_tired, self_time, had_help, note")
    .eq("log_date", getTodayDateString())
    .maybeSingle();

  if (error) {
    throw error;
  }

  if (!data) {
    return null;
  }

  return {
    mood: data.mood,
    stress: data.stress,
    sleptWell: data.slept_well,
    feltTired: data.felt_tired,
    selfTime: data.self_time,
    hadHelp: data.had_help,
    note: data.note ?? "",
  };
}

// Guardar o registo de hoje (cria um novo ou atualiza o existente)
export async function saveTodayLog(log: DailyLogInput) {
  const { data: userData, error: userError } = await supabase.auth.getUser();

  if (userError || !userData.user) {
    throw new Error("Sessão expirada. Inicie sessão novamente.");
  }

  const { error } = await supabase.from("daily_logs").upsert(
    {
      user_id: userData.user.id,
      log_date: getTodayDateString(),
      mood: log.mood,
      stress: log.stress,
      slept_well: log.sleptWell,
      felt_tired: log.feltTired,
      self_time: log.selfTime,
      had_help: log.hadHelp,
      note: log.note.trim() || null,
      updated_at: new Date().toISOString(),
    },
    { onConflict: "user_id,log_date" },
  );

  if (error) {
    throw error;
  }
}
