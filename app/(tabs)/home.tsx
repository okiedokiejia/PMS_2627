import { Stack } from "expo-router";
import { StatusBar } from "expo-status-bar";
import { StyleSheet, Text, View, ScrollView } from "react-native";
import { useEffect, useState } from "react";
import { supabase } from "../../lib/supabase";
import HeaderActions from "../../components/headerActions";
import MoodSelector from "../../components/moodSelector";
import ChatCard from "../../components/chatCard";
import ActionCard from "../../components/actionCard";
import GoalCard from "../../components/goalCard";
import InfoBanner from "../../components/infoBanner";

export default function Home() {
  // Nome do utilizador
  const [name, setName] = useState("");

  // Humor escolhido hoje (1 a 5)
  const [mood, setMood] = useState<number | null>(null);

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

  // Mostra a Data do dia de hoje
  const today = new Date().toLocaleDateString("pt-PT", {
    weekday: "long",
    day: "numeric",
    month: "long",
  });
  const formattedDate = today.charAt(0).toUpperCase() + today.slice(1);

  return (
    <ScrollView contentContainerStyle={styles.container}>
      {/* CABEÇALHO */}
      <View style={styles.header}>
        <View>
          <Text style={styles.date}>{formattedDate}</Text>
          <Text style={styles.greeting}>Olá, {name}</Text>
        </View>

        {/* BOTÕES AJUDA E PERFIL */}
        <HeaderActions />
      </View>

      {/* COMO TE SENTES HOJE */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Como te sentes hoje?</Text>
        <MoodSelector selectedMood={mood} onSelectMood={setMood} />
      </View>

      {/* PRECISAS DE DESABAFAR */}
      <View style={styles.section}>
        <ChatCard />
      </View>

      {/* ATALHOS: REGISTAR DIA E EVOLUÇÃO */}
      <View style={[styles.section, styles.actionsRow]}>
        <ActionCard title="Registar o meu dia" />
        <ActionCard title="Veja a sua evolução" />
      </View>

      {/* META DE HOJE - Por enquanto está apenas em texto !!*/}
      <View style={styles.section}>
        <GoalCard goal="Fazer 2 pausas para mim" completed={1} total={2} />
      </View>

      {/* DIREITOS DO CUIDADOR - Por enquanto está apenas em texto !!*/}
      <InfoBanner text="Conhece os teus direitos como cuidador/a informal" />
    </ScrollView>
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
    marginBottom: 30,
  },

  date: {
    fontSize: 13,
    color: "#777777",
    marginBottom: 4,
  },

  greeting: {
    fontSize: 24,
    fontWeight: "bold",
    color: "#000000",
  },

  section: {
    marginBottom: 30,
  },

  sectionTitle: {
    fontSize: 17,
    fontWeight: "bold",
    color: "#000000",
    marginBottom: 15,
  },

  actionsRow: {
    flexDirection: "row",
    gap: 12,
  },
});
