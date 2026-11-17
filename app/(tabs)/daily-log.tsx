import { useCallback, useEffect, useState } from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
  KeyboardAvoidingView,
  Platform,
  ActivityIndicator,
} from "react-native";
import { router, useFocusEffect } from "expo-router";
import HeaderActions from "../../components/headerActions";
import SectionCard from "../../components/sectionCard";
import MoodSelector from "../../components/moodSelector";
import LevelSelector from "../../components/levelSelector";
import OptionSelector from "../../components/optionSelector";
import CustomAlert from "../../components/customAlert";
import LogSavedMessage from "../../components/logSavedMessage";
import { getFormattedToday } from "../../lib/date";
import { getTodayLog, saveTodayLog, type Answer } from "../../lib/dailyLogs";

const ANSWER_OPTIONS = [
  { value: "yes", label: "Sim" },
  { value: "partial", label: "Mais ou menos" },
  { value: "no", label: "Não" },
] as const;

const HELP_OPTIONS = [
  { value: "yes", label: "Sim" },
  { value: "no", label: "Não" },
] as const;

const STRESS_LABELS = [
  "Muito baixo",
  "Baixo",
  "Moderado",
  "Alto",
  "Muito alto",
] as const;

// Número máximo de caracteres da nota
const NOTE_MAX_LENGTH = 300;

export default function DailyLog() {
  // Estado dos campos do registo
  const [mood, setMood] = useState<number | null>(null);
  const [stress, setStress] = useState<number | null>(null);
  const [sleptWell, setSleptWell] = useState<Answer | null>(null);
  const [feltTired, setFeltTired] = useState<Answer | null>(null);
  const [selfTime, setSelfTime] = useState<Answer | null>(null);
  const [hadHelp, setHadHelp] = useState<Answer | null>(null);
  const [note, setNote] = useState("");

  // Estados de carregamento
  const [loadingLog, setLoadingLog] = useState(true);
  const [saving, setSaving] = useState(false);

  // Indica se já existe um registo de hoje (para atualizar em vez de criar)
  const [alreadyLogged, setAlreadyLogged] = useState(false);

  // Mostrar a mensagem de confirmação depois de guardar
  const [showSaved, setShowSaved] = useState(false);

  // Ao sair deste separador, voltar ao formulário
  useFocusEffect(
    useCallback(() => {
      return () => setShowSaved(false);
    }, []),
  );

  // Estado do CustomAlert
  const [alertData, setAlertData] = useState({
    visible: false,
    title: "",
    message: "",
  });

  const showError = (title: string, message: string) => {
    setAlertData({ visible: true, title, message });
  };

  // Carregar o registo de hoje, se já existir
  useEffect(() => {
    const loadTodayLog = async () => {
      try {
        const log = await getTodayLog();

        if (log) {
          setMood(log.mood);
          setStress(log.stress);
          setSleptWell(log.sleptWell);
          setFeltTired(log.feltTired);
          setSelfTime(log.selfTime);
          setHadHelp(log.hadHelp);
          setNote(log.note);
          setAlreadyLogged(true);
        }
      } catch (error) {
        showError(
          "Erro ao carregar",
          "Não foi possível carregar o registo de hoje.",
        );
      } finally {
        setLoadingLog(false);
      }
    };

    void loadTodayLog();
  }, []);

  // O humor e o stress são obrigatórios
  const canSave = mood !== null && stress !== null && !saving;

  const handleSave = async () => {
    if (mood === null || stress === null) {
      return;
    }

    setSaving(true);

    try {
      await saveTodayLog({
        mood,
        stress,
        sleptWell,
        feltTired,
        selfTime,
        hadHelp,
        note,
      });

      setAlreadyLogged(true);
      setShowSaved(true);
    } catch (error) {
      showError(
        "Erro ao guardar",
        "Não foi possível guardar o registo. Verifique a ligação e tente novamente.",
      );
    } finally {
      setSaving(false);
    }
  };

  // Enquanto carrega o registo de hoje
  if (loadingLog) {
    return (
      <View style={styles.loadingContainer}>
        <ActivityIndicator size="large" color="#5886D2" />
      </View>
    );
  }

  // Depois de guardar
  if (showSaved) {
    return (
      <View style={styles.savedContainer}>
        {/* CABEÇALHO */}
        <View style={styles.header}>
          <Text style={styles.title}>Registar o dia</Text>
          <HeaderActions />
        </View>

        <LogSavedMessage
          onViewProgress={() => router.navigate("/progress")}
          onGoHome={() => router.navigate("/home")}
        />
      </View>
    );
  }

  return (
    <KeyboardAvoidingView
      style={{ flex: 1 }}
      behavior={Platform.OS === "ios" ? "padding" : "height"}
    >
      <ScrollView
        contentContainerStyle={styles.container}
        keyboardShouldPersistTaps="handled"
      >
        {/* CABEÇALHO */}
        <View style={styles.header}>
          <Text style={styles.title}>Registar o dia</Text>
          <HeaderActions />
        </View>

        <Text style={styles.date}>{getFormattedToday()}</Text>

        {/* AVISO DE REGISTO JÁ FEITO */}
        {alreadyLogged && (
          <Text style={styles.alreadyLogged}>
            Já registaste o dia de hoje. Podes alterar as respostas.
          </Text>
        )}

        {/* HUMOR */}
        <SectionCard title="Como te sentes hoje?">
          <MoodSelector selectedMood={mood} onSelectMood={setMood} />
        </SectionCard>

        {/* NÍVEL DE STRESS */}
        <SectionCard title="Nível de stress">
          <LevelSelector
            labels={STRESS_LABELS}
            selectedLevel={stress}
            onSelectLevel={setStress}
          />
        </SectionCard>

        {/* SONO E CANSAÇO */}
        <SectionCard title="Dormiste bem?">
          <OptionSelector
            options={ANSWER_OPTIONS}
            selectedValue={sleptWell}
            onSelect={setSleptWell}
          />

          <Text style={styles.question}>Sentiste-te cansado/a?</Text>
          <OptionSelector
            options={ANSWER_OPTIONS}
            selectedValue={feltTired}
            onSelect={setFeltTired}
          />
        </SectionCard>

        {/* AUTOCUIDADO E APOIO */}
        <SectionCard title="Tiveste tempo para ti?">
          <OptionSelector
            options={ANSWER_OPTIONS}
            selectedValue={selfTime}
            onSelect={setSelfTime}
          />

          <Text style={styles.question}>Alguém te ajudou a cuidar hoje?</Text>
          <OptionSelector
            options={HELP_OPTIONS}
            selectedValue={hadHelp}
            onSelect={setHadHelp}
          />
        </SectionCard>

        {/* NOTA */}
        <SectionCard title="Nota (opcional)">
          <TextInput
            style={styles.noteInput}
            placeholder="O que marcou o teu dia?"
            placeholderTextColor="#999999"
            value={note}
            onChangeText={setNote}
            multiline
            maxLength={NOTE_MAX_LENGTH}
            textAlignVertical="top"
          />
          <Text style={styles.noteCounter}>
            {note.length}/{NOTE_MAX_LENGTH}
          </Text>
        </SectionCard>

        {/* BOTÃO GUARDAR */}
        <TouchableOpacity
          style={[styles.button, !canSave && styles.buttonDisabled]}
          disabled={!canSave}
          onPress={handleSave}
        >
          <Text style={styles.buttonText}>
            {saving
              ? "A guardar..."
              : alreadyLogged
                ? "Atualizar registo"
                : "Guardar registo"}
          </Text>
        </TouchableOpacity>

        {(mood === null || stress === null) && (
          <Text style={styles.hint}>
            Escolhe o humor e o nível de stress para guardar.
          </Text>
        )}
      </ScrollView>

      {/* CUSTOM ALERT */}
      <CustomAlert
        visible={alertData.visible}
        title={alertData.title}
        message={alertData.message}
        type="error"
        onClose={() => setAlertData({ ...alertData, visible: false })}
      />
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  loadingContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#FFFFFF",
  },

  savedContainer: {
    flex: 1,
    padding: 25,
    paddingTop: 60,
    backgroundColor: "#FFFFFF",
  },

  container: {
    flexGrow: 1,
    padding: 25,
    paddingTop: 60,
    backgroundColor: "#FFFFFF",
  },

  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 6,
  },

  title: {
    fontSize: 24,
    fontWeight: "bold",
    color: "#000000",
  },

  date: {
    fontSize: 13,
    color: "#777777",
    marginBottom: 20,
  },

  alreadyLogged: {
    fontSize: 13,
    color: "#5886D2",
    backgroundColor: "#E3EBF8",
    borderRadius: 10,
    padding: 12,
    marginBottom: 15,
  },

  question: {
    fontSize: 17,
    fontWeight: "bold",
    color: "#000000",
    marginTop: 20,
    marginBottom: 15,
  },

  noteInput: {
    minHeight: 90,
    borderWidth: 1,
    borderColor: "#DDD",
    borderRadius: 10,
    padding: 12,
    fontSize: 15,
  },

  noteCounter: {
    alignSelf: "flex-end",
    fontSize: 12,
    color: "#999999",
    marginTop: 6,
  },

  button: {
    width: "100%",
    backgroundColor: "#5886D2",
    padding: 17,
    borderRadius: 30,
    alignItems: "center",
    marginTop: 10,
  },

  buttonDisabled: {
    opacity: 0.45,
  },

  buttonText: {
    color: "#FFFFFF",
    fontSize: 17,
    fontWeight: "bold",
  },

  hint: {
    fontSize: 13,
    color: "#777777",
    textAlign: "center",
    marginTop: 10,
  },
});
