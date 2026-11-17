import { Stack } from "expo-router";
import { StatusBar } from "expo-status-bar";
import { StyleSheet, Text, View, ScrollView } from "react-native";
import { useEffect, useState } from "react";
import { supabase } from "../lib/supabase";
import HeaderActions from "../components/headerActions";

export default function Home() {
  // Nome do utilizador
  const [name, setName] = useState("");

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
});
