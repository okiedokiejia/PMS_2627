
import {
  Alert,
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  ActivityIndicator,
} from "react-native";
import { useEffect, useState } from "react";
import type { ReactNode } from "react";
import { Ionicons } from "@react-native-vector-icons/ionicons";
import { router } from "expo-router";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import BackArrow from "../../components/backArrow";
import { headerStyles } from "../../styles/header.styles";
import { styles, BLUE } from "../../styles/authentication/privacy.styles";
import { supabase } from "../../lib/supabase";
import { showToast } from "../../lib/toast";

function PrivacySection({
  icon,
  title,
  children,
}: {
  icon: string;
  title: string;
  children: ReactNode;
}) {
  return (
    <View style={styles.section}>
      <View style={styles.sectionHeader}>
        <View style={styles.iconBox}>
          <Ionicons name={icon as any} size={21} color={BLUE} />
        </View>

        <Text style={styles.sectionTitle}>{title}</Text>
      </View>

      <View style={styles.sectionContent}>{children}</View>
    </View>
  );
}

export default function Privacy() {
  const insets = useSafeAreaInsets();
  const [hasAccount, setHasAccount] = useState(false);
  const [acceptedAt, setAcceptedAt] = useState<string | null>(null);
  const [loadingConsent, setLoadingConsent] = useState(true);
  const [savingConsent, setSavingConsent] = useState(false);

  useEffect(() => {
    const loadConsent = async () => {
      try {
        const { data, error } = await supabase.auth.getUser();
        if (error) throw error;

        const user = data.user;
        setHasAccount(Boolean(user));
        setAcceptedAt(
          user?.user_metadata?.privacy_policy_accepted === true &&
            typeof user.user_metadata?.privacy_policy_accepted_at === "string"
            ? user.user_metadata.privacy_policy_accepted_at
            : null,
        );
      } catch (error) {
        console.error("Erro ao carregar aceitação da política:", error);
        showToast(
          "Não foi possível carregar o estado da aceitação",
          "Verifica a ligação à internet e tenta novamente.",
          "error",
        );
      } finally {
        setLoadingConsent(false);
      }
    };

    void loadConsent();
  }, []);

  const saveConsent = async (accepted: boolean) => {
    if (!hasAccount || savingConsent) return;

    setSavingConsent(true);

    try {
      const timestamp = accepted ? new Date().toISOString() : null;
      const { error } = await supabase.auth.updateUser({
        data: {
          privacy_policy_accepted: accepted,
          privacy_policy_accepted_at: timestamp,
          privacy_policy_version: "1",
        },
      });

      if (error) throw error;

      setAcceptedAt(timestamp);
      showToast(
        accepted ? "Política aceite" : "Aceitação removida",
        accepted
          ? "A tua aceitação foi guardada na tua conta."
          : "Podes voltar a aceitar a política nesta página.",
        "success",
      );
    } catch (error) {
      console.error("Erro ao guardar aceitação da política:", error);
      showToast(
        "Não foi possível guardar",
        "Verifica a ligação à internet e tenta novamente.",
        "error",
      );
    } finally {
      setSavingConsent(false);
    }
  };

  const confirmRemoveConsent = () => {
    Alert.alert(
      "Remover aceitação?",
      "O chatbot ficará bloqueado até voltares a aceitar a Política de Privacidade.",
      [
        { text: "Cancelar", style: "cancel" },
        {
          text: "Remover",
          style: "destructive",
          onPress: () => void saveConsent(false),
        },
      ],
    );
  };

  return (
    <View style={styles.screen}>
      {/* CABEÇALHO */}
      <View
        style={[
          styles.header,
          { height: insets.top + 60, paddingTop: insets.top },
        ]}
      >
        <TouchableOpacity
          style={styles.backButton}
          onPress={() => router.back()}
          accessibilityRole="button"
          accessibilityLabel="Voltar"
        >
          <BackArrow />
        </TouchableOpacity>

        <Text style={headerStyles.title}>Privacidade</Text>
      </View>

      <ScrollView
        contentContainerStyle={[
          styles.container,
          { paddingBottom: insets.bottom + 35 },
        ]}
        showsVerticalScrollIndicator={false}
      >
        {/* INTRODUÇÃO */}
        <View style={styles.intro}>
          <View style={styles.introIcon}>
            <Ionicons
              name="shield-checkmark-outline"
              size={32}
              color={BLUE}
            />
          </View>

          <Text style={styles.title}>Política de Privacidade</Text>

          <Text style={styles.subtitle}>
            Queremos que saibas como são utilizadas e protegidas as informações
            que partilhas connosco. Nesta página explicamos que dados são
            recolhidos, para que servem e como são tratados pela aplicação
            Cuidar de Quem Cuida.
          </Text>
        </View>

        {/* 1. DADOS RECOLHIDOS */}
        <PrivacySection icon="person-outline" title="1. Que informações recolhemos?">
          <Text style={styles.paragraph}>
            Quando utilizas a aplicação, podemos recolher as seguintes
            informações:
          </Text>

          <Text style={styles.bullet}>
            • Dados da conta: nome, endereço de email e palavra-passe, necessários
            para criar e utilizar a tua conta.
          </Text>

          <Text style={styles.bullet}>
            • Fotografia de perfil: caso decidas adicionar uma fotografia.
          </Text>

          <Text style={styles.bullet}>
            • Registos diários: respostas sobre o teu estado emocional, stress,
            descanso, cansaço, tempo dedicado a ti próprio e apoio recebido.
          </Text>

          <Text style={styles.bullet}>
            • Notas pessoais: informações que decidas escrever nos teus registos
            diários.
          </Text>

          <Text style={styles.bullet}>
            • Conversas com o assistente: mensagens que envias ao assistente
            virtual e o contexto necessário para responder.
          </Text>
        </PrivacySection>

        {/* 2. FINALIDADE */}
        <PrivacySection
          icon="clipboard-outline"
          title="2. Para que utilizamos as informações?"
        >
          <Text style={styles.paragraph}>
            As informações que partilhas são utilizadas para:
          </Text>

          <Text style={styles.bullet}>
            • Criar e gerir a tua conta.
          </Text>

          <Text style={styles.bullet}>
            • Apresentar e atualizar os dados do teu perfil.
          </Text>

          <Text style={styles.bullet}>
            • Guardar os teus registos diários e permitir que acompanhes a tua
            evolução ao longo do tempo.
          </Text>

          <Text style={styles.bullet}>
            • Disponibilizar funcionalidades de apoio ao teu bem-estar.
          </Text>

          <Text style={styles.bullet}>
            • Permitir que o assistente virtual responda às tuas mensagens.
          </Text>

          <Text style={styles.paragraph}>
            Não precisas de fornecer informações que não sejam solicitadas
            pela aplicação. A partilha de informações pessoais nas notas e
            conversas é uma decisão tua.
          </Text>
        </PrivacySection>

        {/* 3. ARMAZENAMENTO */}
        <PrivacySection
          icon="server-outline"
          title="3. Onde ficam guardadas as informações?"
        >
          <Text style={styles.paragraph}>
            As informações da tua conta, do teu perfil e os registos diários
            ficam guardados em serviços online utilizados pela aplicação,
            permitindo que possas aceder aos teus dados quando utilizas a tua
            conta.
          </Text>

          <Text style={styles.paragraph}>
            A aplicação utiliza o Supabase para gerir as contas e guardar
            estas informações. A tua palavra-passe é protegida pelo serviço
            responsável pela autenticação e não é guardada pela aplicação de
            forma legível.
          </Text>

          <Text style={styles.paragraph}>
            São utilizados mecanismos de segurança para controlar o acesso às
            informações. O acesso efetivo depende também das configurações de
            segurança dos serviços utilizados.
          </Text>
        </PrivacySection>

        {/* 4. FOTOGRAFIAS */}
        <PrivacySection icon="image-outline" title="4. Fotografias de perfil">
          <Text style={styles.paragraph}>
            Se escolheres adicionar uma fotografia de perfil, esta será
            guardada num serviço online utilizado pela aplicação.
          </Text>

          <Text style={styles.paragraph}>
            Quando adicionas uma nova fotografia, a aplicação atualiza a
            imagem associada à tua conta e tenta eliminar as fotografias
            anteriores.
          </Text>

          <Text style={styles.paragraph}>
            Também podes remover a fotografia nas definições do teu perfil.
            Quando o fazes, a aplicação remove a referência à imagem e tenta
            eliminar os ficheiros guardados.
          </Text>

          <View style={styles.notice}>
            <Ionicons
              name="information-circle-outline"
              size={19}
              color="#B7791F"
            />

            <Text style={styles.noticeText}>
              Atenção: atualmente, as fotografias são guardadas num espaço
              público. Isto significa que podem ser acedidas por outras pessoas
              através do respetivo endereço. Evita utilizar fotografias que
              não queiras tornar públicas.
            </Text>
          </View>
        </PrivacySection>

        {/* 5. CHATBOT */}
        <PrivacySection
          icon="chatbubble-ellipses-outline"
          title="5. Assistente virtual"
        >
          <Text style={styles.paragraph}>
            A aplicação inclui um assistente virtual que utiliza inteligência
            artificial, através do serviço Google Gemini, para responder às
            tuas mensagens.
          </Text>

          <Text style={styles.paragraph}>
            Sempre que envias uma mensagem, o seu conteúdo e parte do histórico
            da conversa são enviados para o Google Gemini. Isto permite que o
            assistente tenha contexto e consiga dar respostas mais adequadas.
          </Text>

          <Text style={styles.paragraph}>
            As mensagens são mantidas temporariamente na aplicação enquanto
            utilizas a conversa. Na implementação atual, o chatbot não guarda
            essas mensagens na base de dados da aplicação.
          </Text>

          <Text style={styles.paragraph}>
            No entanto, o Google Gemini é um serviço externo e o tratamento
            das mensagens está sujeito às regras e à política de privacidade
            da Google. A aplicação não controla durante quanto tempo esse
            serviço poderá conservar os dados.
          </Text>

          <View style={styles.notice}>
            <Ionicons
              name="information-circle-outline"
              size={19}
              color="#B7791F"
            />

            <Text style={styles.noticeText}>
              Evita partilhar palavras-passe, moradas, números de telefone ou
              outras informações pessoais que permitam identificar-te nas
              conversas com o assistente.
            </Text>
          </View>
        </PrivacySection>

        {/* 6. DIREITOS */}
        <PrivacySection icon="hand-left-outline" title="6. Quais são os teus direitos?">
          <Text style={styles.paragraph}>
            Tens o direito de saber que informações pessoais são guardadas
            sobre ti e podes solicitar que sejam consultadas, corrigidas ou
            eliminadas, de acordo com a legislação aplicável.
          </Text>

          <Text style={styles.paragraph}>
            Podes remover a tua fotografia de perfil diretamente nas
            definições do perfil.
          </Text>

          <Text style={styles.paragraph}>
            Para pedidos relacionados com os restantes dados da tua conta,
            deverás contactar a equipa responsável pela aplicação.
          </Text>
        </PrivacySection>

        {/* 7. CONTACTO */}
        <PrivacySection icon="mail-outline" title="7. Dúvidas ou questões">
          <Text style={styles.paragraph}>
            Se tiveres dúvidas sobre a utilização das tuas informações ou
            quiseres fazer um pedido relacionado com os teus dados pessoais,
            poderás contactar a equipa responsável pelo desenvolvimento da
            aplicação.
          </Text>
        </PrivacySection>

        {/* NOTA FINAL */}
        <View style={styles.footer}>
          <Text style={styles.footerText}>Cuidar de Quem Cuida</Text>

          <Text style={styles.footerSubtext}>
            A tua privacidade e o teu bem-estar são importantes.
          </Text>
        </View>

        <View style={styles.consentCard}>
          <Text style={styles.consentTitle}>
            {acceptedAt ? "Política aceite" : "Aceitação da política"}
          </Text>
          <Text style={styles.consentDescription}>
            {acceptedAt
              ? `Aceitaste esta política em ${new Date(acceptedAt).toLocaleDateString()}.`
              : "Ao aceitar, confirmas que leste e compreendeste esta Política de Privacidade."}
          </Text>

          {loadingConsent ? (
            <ActivityIndicator color={BLUE} />
          ) : hasAccount ? (
            <TouchableOpacity
              style={[
                styles.consentButton,
                acceptedAt && styles.consentButtonAccepted,
                savingConsent && styles.consentButtonDisabled,
              ]}
              onPress={
                acceptedAt ? confirmRemoveConsent : () => void saveConsent(true)
              }
              disabled={savingConsent}
              activeOpacity={0.8}
              accessibilityRole="button"
            >
              <Text style={styles.consentButtonText}>
                {savingConsent
                  ? "A guardar..."
                  : acceptedAt
                    ? "Retirar aceitação"
                    : "Aceitar Política de Privacidade"}
              </Text>
            </TouchableOpacity>
          ) : (
            <Text style={styles.consentHint}>
              Inicia sessão para guardar a tua aceitação.
            </Text>
          )}
        </View>
      </ScrollView>
    </View>
  );
}
