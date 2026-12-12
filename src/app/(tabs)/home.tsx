import { Stack } from "expo-router";
import { StatusBar } from "expo-status-bar";
import { Text, View, ScrollView } from "react-native";
import { router } from "expo-router";
import { useEffect, useState } from "react";
import { supabase } from "../../lib/supabase";
import HeaderActions from "../../components/headerActions";
import MoodSelector from "../../components/moodSelector";
import ChatCard from "../../components/chatCard";
import ActionCard from "../../components/actionCard";
import GoalCard from "../../components/goalCard";
import InfoBanner from "../../components/infoBanner";
import { getFormattedToday } from "../../lib/date";
import { styles } from "../../styles/tabs/home.styles";
import { getTodayLog, saveTodayMood } from "../../lib/dailyLogs";
import { showToast } from "../../lib/toast";
import { useTodayMood } from "../../context/todayMoodContext";
import ActivityShortcutCard from "../../components/activityShortcutCard";

export default function Home() {
  // Nome do utilizador
  const [name, setName] = useState("");

  // Humor escolhido hoje (1 a 5) partilhado com o "Registar"
  const { mood, setMood } = useTodayMood();

  // Busca o nome guardado no registo
  useEffect(() => {
    const loadUser = async () => {
      const { data } = await supabase.auth.getUser();
      const fullName = data.user?.user_metadata?.full_name ?? "";

      // Mostrar apenas o primeiro nome
      setName(fullName.split(" ")[0]);
    };

    void loadUser();
  }, []);

  // Mostrar o humor já registado hoje (se ainda não foi escolhido nenhum)
  useEffect(() => {
    const loadTodayMood = async () => {
      try {
        const log = await getTodayLog();

        if (log) {
          // Só usa o humor guardado se ainda não foi escolhido nenhum
          setMood((current) => current ?? log.mood);
        }
      } catch {
        // Sem ligação: a página inicial continua a funcionar sem o humor
      }
    };

    void loadTodayMood();
  }, []);

  // Guardar o humor logo que é escolhido
  const handleSelectMood = async (value: number) => {
    const previousMood = mood;
    setMood(value);

    try {
      await saveTodayMood(value);
      showToast("Humor guardado", "Podes completar o registo em Registar.");
    } catch {
      // Se falhar, volta ao humor anterior
      setMood(previousMood);
      showToast(
        "Não foi possível guardar",
        "Verifica a ligação à internet e tenta novamente.",
        "error",
      );
    }
  };

  return (
    <ScrollView contentContainerStyle={styles.container}>
      {/* CABEÇALHO */}
      <View style={styles.header}>
        <View>
          <Text style={styles.date}>{getFormattedToday()}</Text>
          <Text style={styles.greeting}>Olá, {name}</Text>
        </View>

        {/* BOTÕES AJUDA E PERFIL */}
        <HeaderActions />
      </View>

      {/* COMO TE SENTES HOJE */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Como te sentes hoje?</Text>
        <MoodSelector selectedMood={mood} onSelectMood={handleSelectMood} />
      </View>

      {/* PRECISAS DE DESABAFAR */}
      <View style={styles.section}>
        <ChatCard
          onPress={() =>
            router.navigate({ pathname: "/chat", params: { from: "/home" } })
          }
        />
      </View>

      {/* ATALHOS: REGISTAR DIA E EVOLUÇÃO */}
      <View style={[styles.section, styles.actionsRow]}>
        <ActionCard
          title="Registar o meu dia"
          onPress={() =>
            router.navigate({ pathname: "/daily-log", params: { from: "/home" } })
          }
        />
        <ActionCard
          title="Vê a tua evolução"
          onPress={() =>
            router.navigate({ pathname: "/progress", params: { from: "/home" } })
          }
        />
      </View>

      {/* META DE HOJE - Por enquanto está apenas em texto !!*/}
      <View style={styles.section}>
        <GoalCard goal="Fazer 2 pausas para mim" completed={1} total={2} />
      </View>

      {/* ATIVIDADES DE RELAXAMENTO */}
      <View style={styles.section}>
        <ActivityShortcutCard
          onPress={() =>
            router.navigate({
              pathname: "/chat",
              params: { from: "/home", mode: "activities" },
            })
          }
        />
      </View>

      {/* DIREITOS DO CUIDADOR - Por enquanto está apenas em texto !!*/}
      <InfoBanner
        text="Conhece os teus direitos como cuidador/a informal"
        onPress={() =>
          router.navigate({
            pathname: "/resources",
            params: { category: "rights", from: "/home" },
          })
        }
      />
    </ScrollView>
  );
}
