import { useState } from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
  KeyboardAvoidingView,
  Platform,
} from "react-native";
import HeaderActions from "../../components/headerActions";
import SectionCard from "../../components/sectionCard";
import MoodSelector from "../../components/moodSelector";
import LevelSelector from "../../components/levelSelector";
import OptionSelector from "../../components/optionSelector";
import { getFormattedToday } from "../../lib/date";

// Respostas possíveis às perguntas de sim/não
type Answer = "yes" | "partial" | "no";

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

  // O humor e o stress são obrigatórios
  const canSave = mood !== null && stress !== null;

  const handleSave = () => {
    // Por agora apenas mostra os dados (a ligação ao Supabase vem a seguir)
    console.log({
      mood,
      stress,
      sleptWell,
      feltTired,
      selfTime,
      hadHelp,
      note: note.trim(),
    });
  };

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
          <Text style={styles.buttonText}>Guardar registo</Text>
        </TouchableOpacity>

        {!canSave && (
          <Text style={styles.hint}>
            Escolhe o humor e o nível de stress para guardar.
          </Text>
        )}
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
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
