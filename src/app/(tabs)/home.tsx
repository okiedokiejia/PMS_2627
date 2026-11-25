import { Stack } from "expo-router";
import { StatusBar } from "expo-status-bar";
<<<<<<< HEAD:src/app/(tabs)/home.tsx
import { Text, View, ScrollView } from "react-native";
=======
import { StyleSheet, Text, View, ScrollView } from "react-native";
import { router } from "expo-router";
>>>>>>> a27cd8297d642bada6e1081489d691334ace07e2:app/(tabs)/home.tsx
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
        <MoodSelector selectedMood={mood} onSelectMood={setMood} />
      </View>

      {/* PRECISAS DE DESABAFAR */}
      <View style={styles.section}>
        <ChatCard onPress={() => router.navigate("/chat")} />
      </View>

      {/* ATALHOS: REGISTAR DIA E EVOLUÇÃO */}
      <View style={[styles.section, styles.actionsRow]}>
        <ActionCard
          title="Registar o meu dia"
          onPress={() => router.navigate("/daily-log")}
        />
        <ActionCard
          title="Veja a sua evolução"
          onPress={() => router.navigate("/progress")}
        />
      </View>

      {/* META DE HOJE - Por enquanto está apenas em texto !!*/}
      <View style={styles.section}>
        <GoalCard goal="Fazer 2 pausas para mim" completed={1} total={2} />
      </View>

      {/* DIREITOS DO CUIDADOR - Por enquanto está apenas em texto !!*/}
      <InfoBanner
        text="Conhece os teus direitos como cuidador/a informal"
        onPress={() => router.navigate("/resources")}
      />
    </ScrollView>
  );
}

