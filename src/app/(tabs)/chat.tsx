import React, { useRef, useState } from "react";
import {
  ActivityIndicator,
  FlatList,
  Image,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  StatusBar,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import HeaderActions from "../../components/headerActions";
import TabPageTitle from "../../components/tabPageTitle";
import { styles } from "../../styles/tabs/chatbot.styles";
import SegmentedControl from "../../components/segmentedControl";
import ActivityList from "../../components/activityList";

type ChatIconName =
  | "heart-outline"
  | "refresh-outline"
  | "alert-circle-outline"
  | "arrow-up";

// Logótipo da aplicação, ao lado das respostas do assistente
const LOGO = require("../../../assets/Images/Logo.png");

const CHAT_ICON_GLYPHS: Record<ChatIconName, string> = {
  "heart-outline": "♡",
  "refresh-outline": "↻",
  "alert-circle-outline": "ⓘ",
  "arrow-up": "↑",
};

function ChatIcon({
  name,
  size,
  color,
}: {
  name: ChatIconName;
  size: number;
  color: string;
}) {
  return (
    <Text style={{ fontSize: size, lineHeight: size + 2, color }}>
      {CHAT_ICON_GLYPHS[name]}
    </Text>
  );
}

interface ChatMessage {
  id: string;
  role: "user" | "model";
  text: string;
  time: string;
}

// Replace with your existing API endpoint.
// Note: In Expo Go on a physical phone, use your computer's local IP
// (e.g., "http://192.168.1.15:3000/api/chat") or a deployed HTTPS URL, not "localhost".
const API_URL = "/api/chatbot"; // Adjust this path as needed for your project structure

const CAREGIVER_PROMPTS = [
  {
    label: "Exaustão",
    text: "Hoje sinto-me sem forças e só preciso que alguém me ouça.",
  },
  {
    label: "Sentir culpa",
    text: "Sinto culpa por querer algum tempo para mim. Como posso lidar com isso?",
  },
  {
    label: "Sobrecarga",
    text: "Sinto que tudo é demasiado. Ajuda-me a parar um momento e respirar.",
  },
  {
    label: "Pequena conquista",
    text: "Quero partilhar uma coisa boa que aconteceu hoje, mesmo que pequena.",
  },
];

// Separadores do topo: conversar com o assistente ou fazer uma atividade
type ChatMode = "chat" | "activities";

const MODE_OPTIONS = [
  { value: "chat", label: "Conversar" },
  { value: "activities", label: "Atividades" },
] as const;

const createId = () =>
  `${Date.now()}-${Math.random().toString(36).slice(2, 9)}`;

const formatTime = () =>
  new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });

export default function CaregiverChatScreen() {
  const [mode, setMode] = useState<ChatMode>("chat");
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [input, setInput] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const flatListRef = useRef<FlatList<ChatMessage>>(null);

  const handleNewConversation = () => {
    setMessages([]);
    setInput("");
    setError(null);
    setIsLoading(false);
  };

  const sendMessage = async (presetText?: string) => {
    const trimmed = (presetText ?? input).trim();
    if (!trimmed || isLoading) return;

    setError(null);
    if (!presetText) setInput("");

    const userMsg: ChatMessage = {
      id: createId(),
      role: "user",
      text: trimmed,
      time: formatTime(),
    };

    const updatedMessages = [...messages, userMsg];
    setMessages(updatedMessages);
    setIsLoading(true);

    try {
      const response = await fetch(API_URL, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          message: trimmed,
          history: messages.map(({ role, text }) => ({
            role,
            parts: [{ text }],
          })),
        }),
      });

      const data = await response.json();
      if (!response.ok) {
        throw new Error(
          data.error ||
            "Não foi possível contactar o teu assistente de apoio neste momento.",
        );
      }

      const replyText =
        data.reply || data.text || data.message || "Estou aqui contigo.";

      const modelMsg: ChatMessage = {
        id: createId(),
        role: "model",
        text: replyText,
        time: formatTime(),
      };

      setMessages((prev) => [...prev, modelMsg]);
    } catch (err) {
      setError(
        (err as Error).message ||
          "Algo correu mal. Respira fundo e tenta novamente.",
      );
    } finally {
      setIsLoading(false);
    }
  };

  const renderMessage = ({ item }: { item: ChatMessage }) => {
    const isUser = item.role === "user";

    return (
      <View
        style={[styles.messageRow, isUser ? styles.userRow : styles.modelRow]}
      >
        {!isUser && <Image source={LOGO} style={styles.botAvatar} />}

        <View
          style={[
            styles.bubble,
            isUser ? styles.userBubble : styles.modelBubble,
          ]}
        >
          <Text
            style={[
              styles.bubbleText,
              isUser ? styles.userText : styles.modelText,
            ]}
          >
            {item.text}
          </Text>
          <Text
            style={[
              styles.timeText,
              isUser ? styles.userTime : styles.modelTime,
            ]}
          >
            {item.time}
          </Text>
        </View>
      </View>
    );
  };

  const renderEmptyState = () => (
    <ScrollView
      contentContainerStyle={styles.emptyContainer}
      keyboardShouldPersistTaps="handled"
    >
      <View style={styles.welcomeIconCircle}>
        <ChatIcon name="heart-outline" size={30} color="#5886D2" />
      </View>

      <Text style={styles.welcomeTitle}>
        Não tens de enfrentar tudo sozinho/a
      </Text>
      <Text style={styles.welcomeSubtitle}>
        Este é um espaço tranquilo e sem julgamentos. Partilha como está a
        correr o teu dia, desabafa quando as coisas forem difíceis ou
        simplesmente faz uma pausa.
      </Text>

      <Text style={styles.promptsLabel}>Não sabes por onde começar?</Text>

      <View style={styles.promptsGrid}>
        {CAREGIVER_PROMPTS.map((item) => (
          <TouchableOpacity
            key={item.label}
            style={styles.promptCard}
            activeOpacity={0.75}
            onPress={() => sendMessage(item.text)}
          >
            <Text style={styles.promptCardTitle}>{item.label}</Text>
            <Text style={styles.promptCardText} numberOfLines={2}>
              “{item.text}”
            </Text>
          </TouchableOpacity>
        ))}
      </View>
    </ScrollView>
  );

  return (
    <SafeAreaView style={styles.safeArea} edges={["top"]}>
      <StatusBar barStyle="dark-content" />

      {/* CABEÇALHO */}
      <View style={styles.pageHeader}>
        <TabPageTitle title="Conversar" />
        <HeaderActions />
      </View>

      {/* CONVERSAR / ATIVIDADES */}
      <View style={styles.modeSelector}>
        <SegmentedControl
          segments={MODE_OPTIONS}
          selectedValue={mode}
          onSelect={setMode}
        />
      </View>

      {mode === "activities" ? (
        <ActivityList />
      ) : (
        <>
          {/* Warm Header */}
          <View style={styles.header}>
            <View style={styles.headerLeft}>
              <View style={styles.headerDot} />
              <View>
                <Text style={styles.headerTitle}>CareSpace</Text>
                <Text style={styles.headerSubtitle}>
                  O teu espaço de apoio emocional
                </Text>
              </View>
            </View>

            {messages.length > 0 && (
              <TouchableOpacity
                onPress={handleNewConversation}
                style={styles.resetButton}
                activeOpacity={0.7}
              >
                <ChatIcon name="refresh-outline" size={16} color="#5886D2" />
                <Text style={styles.resetText}>Recomeçar</Text>
              </TouchableOpacity>
            )}
          </View>

          <KeyboardAvoidingView
            style={styles.flex}
            behavior={Platform.OS === "ios" ? "padding" : "height"}
            keyboardVerticalOffset={Platform.OS === "ios" ? 0 : 12}
          >
            {/* Chat Area or Welcome Screen */}
            {messages.length === 0 ? (
              renderEmptyState()
            ) : (
              <FlatList
                ref={flatListRef}
                data={messages}
                keyExtractor={(item) => item.id}
                renderItem={renderMessage}
                contentContainerStyle={styles.chatList}
                keyboardShouldPersistTaps="handled"
                onContentSizeChange={() =>
                  flatListRef.current?.scrollToEnd({ animated: true })
                }
                ListFooterComponent={
                  isLoading ? (
                    <View style={styles.loadingRow}>
                      <Image source={LOGO} style={styles.botAvatar} />
                      <View style={styles.loadingBubble}>
                        <ActivityIndicator size="small" color="#5886D2" />
                        <Text style={styles.loadingText}>
                          Estou aqui para te ouvir...
                        </Text>
                      </View>
                    </View>
                  ) : undefined
                }
              />
            )}

            {/* Gentle Error Banner */}
            {error && (
              <View style={styles.errorBanner}>
                <ChatIcon
                  name="alert-circle-outline"
                  size={16}
                  color="#9B4444"
                />
                <Text style={styles.errorText}>{error}</Text>
              </View>
            )}

            {/* Bottom Composer */}
            <View style={styles.composerWrapper}>
              <View style={styles.composerCard}>
                <TextInput
                  style={styles.input}
                  value={input}
                  onChangeText={setInput}
                  placeholder="Partilha o que te vai na cabeça..."
                  placeholderTextColor="#8F9692"
                  multiline
                  maxLength={1500}
                />
                <TouchableOpacity
                  onPress={() => sendMessage()}
                  disabled={!input.trim() || isLoading}
                  activeOpacity={0.8}
                  style={[
                    styles.sendButton,
                    (!input.trim() || isLoading) && styles.sendButtonDisabled,
                  ]}
                >
                  <ChatIcon name="arrow-up" size={18} color="#FFFFFF" />
                </TouchableOpacity>
              </View>

              <Text style={styles.disclaimer}>
                Apoio emocional — não substitui cuidados médicos nem apoio em
                situações de crise.
              </Text>
            </View>
          </KeyboardAvoidingView>
        </>
      )}
    </SafeAreaView>
  );
}
