import { View, Text, ScrollView, TouchableOpacity, Image } from "react-native";
import {
  useFonts,
  DancingScript_700Bold,
} from "@expo-google-fonts/dancing-script";
import { router } from "expo-router";
import { Ionicons } from "@react-native-vector-icons/ionicons";
import HelpButton from "../components/helpButton";
import { styles } from "../styles/tabs/about.styles";
import BackArrow from "../components/backArrow";
import { headerStyles } from "../styles/header.styles";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import PrivacyLink from "../components/privacyLink";

export default function About() {
  const insets = useSafeAreaInsets();
  const [fontsLoaded] = useFonts({
    DancingScript_700Bold,
  });

  if (!fontsLoaded) {
    return null;
  }

  return (
    <View style={styles.screen}>
      {/* CABEÇALHO FIXO */}
      <View
        style={[
          styles.header,
          { height: insets.top + 60, paddingTop: insets.top },
        ]}
      >
        <TouchableOpacity
          style={styles.backButton}
          onPress={() =>
            router.canGoBack() ? router.back() : router.replace("/profile")
          }
          accessibilityRole="button"
          accessibilityLabel="Voltar"
        >
          <BackArrow />
        </TouchableOpacity>

        <Text style={[headerStyles.title, styles.backTitle]}>
          Sobre a aplicação
        </Text>

        <HelpButton style={styles.helpButton} />
      </View>

      {/* CONTEÚDO COM SCROLL */}
      <ScrollView
        style={styles.scrollView}
        contentContainerStyle={[
          styles.container,
          { paddingBottom: insets.bottom + 40 },
        ]}
        showsVerticalScrollIndicator={false}
      >
        {/* IDENTIDADE DA APLICAÇÃO */}
        <View style={styles.appHeader}>
          <Image
            source={require("../../assets/Images/Logo.png")}
            style={styles.appLogo}
            resizeMode="contain"
          />

          <Text style={styles.appName}>Cuidar de quem cuida!</Text>
          <Text style={styles.appSubtitle}>
            Um espaço de apoio para cuidadores informais
          </Text>
        </View>

        {/* MISSÃO */}
        <View style={styles.card}>
          <View style={styles.sectionHeader}>
            <View style={styles.iconBox}>
              <Ionicons name="heart-outline" size={22} color="#5886D2" />
            </View>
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
            <View style={styles.iconBox}>
              <Ionicons name="apps-outline" size={22} color="#5886D2" />
            </View>
            <Text style={styles.sectionTitle}>O que podes encontrar?</Text>
          </View>

          <View style={styles.feature}>
            <View style={styles.iconBox}>
              <Ionicons name="create-outline" size={22} color="#5886D2" />
            </View>
            <View style={styles.featureInfo}>
              <Text style={styles.featureTitle}>Registo diário</Text>
              <Text style={styles.featureDescription}>
                Regista como te sentes, o teu nível de stress e os teus hábitos
                diários.
              </Text>
            </View>
          </View>

          <View style={styles.feature}>
            <View style={styles.iconBox}>
              <Ionicons name="trending-up" size={22} color="#5886D2" />
            </View>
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
            <View style={styles.iconBox}>
              <Ionicons name="chatbubbles-outline" size={22} color="#5886D2" />
            </View>
            <View style={styles.featureInfo}>
              <Text style={styles.featureTitle}>Espaço para desabafar</Text>
              <Text style={styles.featureDescription}>
                Encontra um espaço onde podes expressar os teus sentimentos e
                preocupações.
              </Text>
            </View>
          </View>

          <View style={styles.feature}>
            <View style={styles.iconBox}>
              <Ionicons name="book-outline" size={22} color="#5886D2" />
            </View>
            <View style={styles.featureInfo}>
              <Text style={styles.featureTitle}>Recursos e informação</Text>
              <Text style={styles.featureDescription}>
                Consulta informação útil sobre os direitos e apoios disponíveis
                para cuidadores informais.
              </Text>
            </View>
          </View>

          <View style={styles.feature}>
            <View style={styles.iconBox}>
              <Ionicons name="flag-outline" size={22} color="#5886D2" />
            </View>
            <View style={styles.featureInfo}>
              <Text style={styles.featureTitle}>Metas pessoais</Text>
              <Text style={styles.featureDescription}>
                Acompanha pequenos objetivos relacionados com o teu autocuidado.
              </Text>
            </View>
          </View>
        </View>

        {/* PRIVACIDADE */}
        <View style={styles.card}>
          <View style={styles.sectionHeader}>
            <View style={styles.iconBox}>
              <Ionicons
                name="shield-checkmark-outline"
                size={22}
                color="#5886D2"
              />
            </View>
            <Text style={styles.sectionTitle}>A tua privacidade</Text>
          </View>

          <Text style={styles.description}>
            A aplicação recolhe e armazena informações como os dados do teu
            perfil e os registos diários, de forma a permitir o funcionamento
            das suas funcionalidades e o acompanhamento do teu bem-estar.
          </Text>

          <Text style={styles.description}>
            Algumas funcionalidades, como o assistente virtual, recorrem a
            serviços externos para processar informação. Podes consultar a nossa
            Política de Privacidade para saberes mais sobre os dados tratados,
            onde são armazenados e como são utilizados.
          </Text>

          <PrivacyLink description="Consulta a nossa" showIcon={false} />
        </View>

        {/* NOTA FINAL */}
        <View style={styles.notice}>
          <View style={styles.noticeIcon}>
            <Ionicons
              name="information-circle-outline"
              size={22}
              color="#5886D2"
            />
          </View>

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
