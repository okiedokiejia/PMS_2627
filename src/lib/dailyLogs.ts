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

// Registo guardado, com a respetiva data
// (o stress pode faltar quando só o humor foi registado na página inicial)
export type DailyLog = Omit<DailyLogInput, "stress"> & {
  stress: number | null;
  date: string;
};

// Colunas lidas da tabela daily_logs
const LOG_COLUMNS =
  "log_date, mood, stress, slept_well, felt_tired, self_time, had_help, note";

// Converter uma linha da base de dados (snake_case) para a app (camelCase)
function toDailyLog(row: any): DailyLog {
  return {
    date: row.log_date,
    mood: row.mood,
    stress: row.stress,
    sleptWell: row.slept_well,
    feltTired: row.felt_tired,
    selfTime: row.self_time,
    hadHelp: row.had_help,
    note: row.note ?? "",
  };
}

// Buscar o registo de hoje (ou null se ainda não existir)
export async function getTodayLog(): Promise<DailyLog | null> {
  const { data, error } = await supabase
    .from("daily_logs")
    .select(LOG_COLUMNS)
    .eq("log_date", getTodayDateString())
    .maybeSingle();

  if (error) {
    throw error;
  }

  return data ? toDailyLog(data) : null;
}

// Buscar os registos desde uma data inclusive, do mais antigo para o mais recente
export async function getLogsSince(startDate: string): Promise<DailyLog[]> {
  const { data, error } = await supabase
    .from("daily_logs")
    .select(LOG_COLUMNS)
    .gte("log_date", startDate)
    .order("log_date", { ascending: true });

  if (error) {
    throw error;
  }

  return data.map(toDailyLog);
}

// Guardar o registo de hoje (cria um novo ou atualiza o existente)
export async function saveTodayLog(log: DailyLogInput) {
  const { data: userData, error: userError } = await supabase.auth.getUser();

  if (userError || !userData.user) {
    throw new Error("Sessão expirada. Inicia sessão novamente.");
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

// Guardar só o humor de hoje (usado na página inicial)
// Se já existir um registo hoje, só o humor é alterado; o resto mantém-se
export async function saveTodayMood(mood: number) {
  const { data: userData, error: userError } = await supabase.auth.getUser();

  if (userError || !userData.user) {
    throw new Error("Sessão expirada. Inicia sessão novamente.");
  }

  const { error } = await supabase.from("daily_logs").upsert(
    {
      user_id: userData.user.id,
      log_date: getTodayDateString(),
      mood,
      updated_at: new Date().toISOString(),
    },
    { onConflict: "user_id,log_date" },
  );

  if (error) {
    throw error;
  }
}
