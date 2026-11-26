
import { View, Text, ScrollView, TouchableOpacity } from "react-native";
import { router } from "expo-router";
import { Ionicons } from "@react-native-vector-icons/ionicons";
import ProfileAvatar from "../components/profileAvatar";
import { styles } from "../styles/tabs/about.styles";

export default function About() {
  return (
    <View style={styles.screen}>
      {/* CABEÇALHO FIXO */}
      <View style={styles.header}>
        <TouchableOpacity
          style={styles.backButton}
          onPress={() =>
            router.canGoBack() ? router.back() : router.replace("/profile")
          }
        >
          <Ionicons name="arrow-back" size={26} color="#222222" />
        </TouchableOpacity>

        <Text style={styles.backTitle}>Sobre a aplicação</Text>

        <TouchableOpacity
          style={styles.helpButton}
          onPress={() => router.push("/ajuda")}
          activeOpacity={0.75}
        >
          <Text style={styles.helpButtonText}>Ajuda</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.profileButton}
          onPress={() => router.push("/profile")}
          activeOpacity={0.75}
        >
          <ProfileAvatar size={34} />
        </TouchableOpacity>
      </View>

      {/* CONTEÚDO COM SCROLL */}
      <ScrollView
        style={styles.scrollView}
        contentContainerStyle={styles.container}
        showsVerticalScrollIndicator={false}
      >
        {/* IDENTIDADE DA APLICAÇÃO */}
        <View style={styles.appHeader}>
          <View style={styles.appIcon}>
            <Ionicons name="heart-outline" size={42} color="#5886D2" />
          </View>

          <Text style={styles.appName}>Cuidar de quem cuida!</Text>
          <Text style={styles.appSubtitle}>
            Um espaço de apoio para cuidadores informais
          </Text>
        </View>

        {/* MISSÃO */}
        <View style={styles.card}>
          <View style={styles.sectionHeader}>
            <Ionicons name="heart-outline" size={23} color="#5886D2" />
            <Text style={styles.sectionTitle}>A nossa missão</Text>
          </View>

          <Text style={styles.description}>
            Cuidar de alguém pode ser uma tarefa exigente, tanto física como
            emocionalmente. Por isso, é importante não esquecer quem cuida.
          </Text>

          <Text style={styles.description}>
            Esta aplicação pretende apoiar os cuidadores informais, oferecendo
            ferramentas para acompanhar o seu bem-estar, refletir sobre o dia a
            dia e encontrar informação útil.
          </Text>
        </View>

        {/* FUNCIONALIDADES */}
        <View style={styles.card}>
          <View style={styles.sectionHeader}>
            <Ionicons name="apps-outline" size={23} color="#5886D2" />
            <Text style={styles.sectionTitle}>O que podes encontrar?</Text>
          </View>

          <View style={styles.feature}>
            <Ionicons name="clipboard-outline" size={22} color="#5886D2" />
            <View style={styles.featureInfo}>
              <Text style={styles.featureTitle}>Registo diário</Text>
              <Text style={styles.featureDescription}>
                Regista como te sentes, o teu nível de stress e os teus hábitos
                diários.
              </Text>
            </View>
          </View>

          <View style={styles.feature}>
            <Ionicons name="stats-chart-outline" size={22} color="#5886D2" />
            <View style={styles.featureInfo}>
              <Text style={styles.featureTitle}>
                Acompanhamento da evolução
              </Text>
              <Text style={styles.featureDescription}>
                Consulta os teus registos e acompanha a evolução do teu
                bem-estar.
              </Text>
            </View>
          </View>

          <View style={styles.feature}>
            <Ionicons
              name="chatbubble-ellipses-outline"
              size={22}
              color="#5886D2"
            />
            <View style={styles.featureInfo}>
              <Text style={styles.featureTitle}>Espaço para desabafar</Text>
              <Text style={styles.featureDescription}>
                Encontra um espaço onde podes expressar os teus sentimentos e
                preocupações.
              </Text>
            </View>
          </View>

          <View style={styles.feature}>
            <Ionicons name="book-outline" size={22} color="#5886D2" />
            <View style={styles.featureInfo}>
              <Text style={styles.featureTitle}>Recursos e informação</Text>
              <Text style={styles.featureDescription}>
                Consulta informação útil sobre os direitos e apoios disponíveis
                para cuidadores informais.
              </Text>
            </View>
          </View>

          <View style={styles.feature}>
            <Ionicons name="flag-outline" size={22} color="#5886D2" />
            <View style={styles.featureInfo}>
              <Text style={styles.featureTitle}>Metas pessoais</Text>
              <Text style={styles.featureDescription}>
                Acompanha pequenos objetivos relacionados com o teu autocuidado.
              </Text>
            </View>
          </View>
        </View>

        {/* NOTA FINAL */}
        <View style={styles.notice}>
          <Ionicons
            name="information-circle-outline"
            size={21}
            color="#5886D2"
          />

          <Text style={styles.noticeText}>
            Esta aplicação é uma ferramenta de apoio ao bem-estar dos cuidadores
            informais e não substitui o acompanhamento de profissionais de
            saúde.
          </Text>
        </View>

        <Text style={styles.footer}>Projeto académico</Text>
      </ScrollView>
    </View>
  );
}
