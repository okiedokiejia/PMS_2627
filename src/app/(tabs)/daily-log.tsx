import { useCallback, useEffect, useState } from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  ScrollView,
  KeyboardAvoidingView,
  Platform,
  ActivityIndicator,
} from "react-native";
import { router, useFocusEffect } from "expo-router";
import HeaderActions from "../../components/headerActions";
import TabPageTitle from "../../components/tabPageTitle";
import SectionCard from "../../components/sectionCard";
import MoodSelector from "../../components/moodSelector";
import LevelSelector from "../../components/levelSelector";
import OptionSelector from "../../components/optionSelector";
import { showToast } from "../../lib/toast";
import LogSavedMessage from "../../components/logSavedMessage";
import { getFormattedToday } from "../../lib/date";
import { getTodayLog, saveTodayLog, type Answer } from "../../lib/dailyLogs";
import { styles } from "../../styles/tabs/daily-log.styles";
import { useTodayMood } from "../../context/todayMoodContext";
import { STRESS_LABELS } from "../../lib/logLabels";

const ANSWER_OPTIONS = [
  { value: "yes", label: "Sim" },
  { value: "partial", label: "Mais ou menos" },
  { value: "no", label: "Não" },
] as const;

const HELP_OPTIONS = [
  { value: "yes", label: "Sim" },
  { value: "no", label: "Não" },
] as const;

// Número máximo de caracteres da nota
const NOTE_MAX_LENGTH = 300;

export default function DailyLog() {
  // Estado dos campos do registo
  const { mood, setMood } = useTodayMood();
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

  // Indica se hoje só foi guardado o humor (na página inicial)
  const [onlyMoodLogged, setOnlyMoodLogged] = useState(false);

  // Mostrar a mensagem de confirmação depois de guardar
  const [showSaved, setShowSaved] = useState(false);

  // Ao sair deste separador, voltar ao formulário
  useFocusEffect(
    useCallback(() => {
      return () => setShowSaved(false);
    }, []),
  );

  // Carregar o registo de hoje, se já existir
  useEffect(() => {
    const loadTodayLog = async () => {
      try {
        const log = await getTodayLog();

        if (log) {
          setMood((current) => current ?? log.mood);
          setStress(log.stress);
          setSleptWell(log.sleptWell);
          setFeltTired(log.feltTired);
          setSelfTime(log.selfTime);
          setHadHelp(log.hadHelp);
          setNote(log.note);
          // Registo completo (tem stress) ou só com o humor da página inicial
          setAlreadyLogged(log.stress !== null);
          setOnlyMoodLogged(log.stress === null);
        }
      } catch (error) {
        showToast(
          "Não foi possível carregar o registo de hoje",
          "Verifica a ligação à internet e tenta novamente.",
          "error",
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
      setOnlyMoodLogged(false);
      setShowSaved(true);
    } catch (error) {
      showToast(
        "Não foi possível guardar o registo",
        "Verifica a ligação à internet e tenta novamente.",
        "error",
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
          <TabPageTitle title="Registar o dia" />
          <HeaderActions />
        </View>

        <LogSavedMessage
          onViewProgress={() =>
            router.navigate({
              pathname: "/progress",
              params: { from: "/daily-log" },
            })
          }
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
          <TabPageTitle title="Registar o dia" />
          <HeaderActions />
        </View>

        <Text style={styles.date}>{getFormattedToday()}</Text>

        {/* AVISO DE REGISTO JÁ FEITO */}
        {alreadyLogged && (
          <Text style={styles.alreadyLogged}>
            Já registaste o dia de hoje. Podes alterar as respostas.
          </Text>
        )}

        {/* AVISO DE HUMOR JÁ GUARDADO NA PÁGINA INICIAL */}
        {onlyMoodLogged && (
          <Text style={styles.alreadyLogged}>
            Já guardaste o teu humor de hoje. Podes completar o registo com o
            resto das respostas.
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
    </KeyboardAvoidingView>
  );
}
