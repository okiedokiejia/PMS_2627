import React, { useRef, useState } from "react";
import {
  ActivityIndicator,
  FlatList,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  StatusBar,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

type ChatIconName =
  | "leaf-outline"
  | "heart-outline"
  | "refresh-outline"
  | "alert-circle-outline"
  | "arrow-up";

const CHAT_ICON_GLYPHS: Record<ChatIconName, string> = {
  "leaf-outline": "❧",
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
const API_URL = "http://192.168.1.15:3000/api/chat";

const CAREGIVER_PROMPTS = [
  {
    label: "Exhausted",
    text: "I feel completely exhausted today and just need someone to listen.",
  },
  {
    label: "Feeling guilty",
    text: "I feel guilty for wanting time for myself. How do I cope with this?",
  },
  {
    label: "Overwhelmed",
    text: "Everything feels too heavy right now. Help me take a moment to breathe.",
  },
  {
    label: "Small win",
    text: "I want to share a small good moment from today.",
  },
];

const createId = () =>
  `${Date.now()}-${Math.random().toString(36).slice(2, 9)}`;

const formatTime = () =>
  new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });

export default function CaregiverChatScreen() {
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
          messages: updatedMessages.map(({ role, text }) => ({ role, text })),
        }),
      });

      if (!response.ok) {
        throw new Error("Could not reach your support companion right now.");
      }

      // Adjust `data.reply` / `data.text` to match what your API page returns
      const data = await response.json();
      const replyText =
        data.reply || data.text || data.message || "I'm here with you.";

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
          "Something went wrong. Take a breath and try again."
      );
    } finally {
      setIsLoading(false);
    }
  };

  const renderMessage = ({ item }: { item: ChatMessage }) => {
    const isUser = item.role === "user";

    return (
      <View
        style={[
          styles.messageRow,
          isUser ? styles.userRow : styles.modelRow,
        ]}
      >
        {!isUser && (
          <View style={styles.avatarBadge}>
            <ChatIcon name="leaf-outline" size={16} color="#4A6B5B" />
          </View>
        )}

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
        <ChatIcon name="heart-outline" size={30} color="#4A6B5B" />
      </View>

      <Text style={styles.welcomeTitle}>You don’t have to carry it all alone</Text>
      <Text style={styles.welcomeSubtitle}>
        This is a quiet, judgment-free space for you. Share how your day is
        going, vent when things are hard, or just take a breather.
      </Text>

      <Text style={styles.promptsLabel}>Not sure where to start?</Text>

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
    <SafeAreaView style={styles.safeArea} edges={["top", "bottom"]}>
      <StatusBar barStyle="dark-content"  />

      {/* Warm Header */}
      <View style={styles.header}>
        <View style={styles.headerLeft}>
          <View style={styles.headerDot} />
          <View>
            <Text style={styles.headerTitle}>CareSpace</Text>
            <Text style={styles.headerSubtitle}>
              Your emotional support companion
            </Text>
          </View>
        </View>

        {messages.length > 0 && (
          <TouchableOpacity
            onPress={handleNewConversation}
            style={styles.resetButton}
            activeOpacity={0.7}
          >
            <ChatIcon name="refresh-outline" size={16} color="#4A6B5B" />
            <Text style={styles.resetText}>Fresh start</Text>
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
                  <View style={styles.avatarBadge}>
                    <ChatIcon name="leaf-outline" size={16} color="#4A6B5B" />
                  </View>
                  <View style={styles.loadingBubble}>
                    <ActivityIndicator size="small" color="#5C7C6B" />
                    <Text style={styles.loadingText}>
                      Listening with care...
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
            <ChatIcon name="alert-circle-outline" size={16} color="#9B4444" />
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
              placeholder="Share whatever is on your mind..."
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
            Supportive companion only — not a substitute for medical or crisis
            care.
          </Text>
        </View>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  flex: {
    flex: 1,
  },
  safeArea: {
    flex: 1,
    backgroundColor: "#FAF8F5",
  },
  header: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: 18,
    paddingVertical: 14,
    borderBottomWidth: 1,
    borderBottomColor: "#ECE6DD",
    backgroundColor: "#FAF8F5",
  },
  headerLeft: {
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
  },
  headerDot: {
    width: 10,
    height: 10,
    borderRadius: 5,
    backgroundColor: "#5C7C6B",
  },
  headerTitle: {
    fontSize: 17,
    fontWeight: "600",
    color: "#2B332F",
    letterSpacing: -0.2,
  },
  headerSubtitle: {
    fontSize: 12,
    color: "#6E7873",
    marginTop: 1,
  },
  resetButton: {
    flexDirection: "row",
    alignItems: "center",
    gap: 5,
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 16,
    backgroundColor: "#EBF1ED",
  },
  resetText: {
    fontSize: 12,
    fontWeight: "500",
    color: "#4A6B5B",
  },

  /* Welcome / Empty State */
  emptyContainer: {
    flexGrow: 1,
    justifyContent: "center",
    alignItems: "center",
    paddingHorizontal: 22,
    paddingVertical: 28,
  },
  welcomeIconCircle: {
    width: 62,
    height: 62,
    borderRadius: 31,
    backgroundColor: "#E9F0EC",
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 18,
  },
  welcomeTitle: {
    fontSize: 22,
    fontWeight: "600",
    color: "#2B332F",
    textAlign: "center",
    lineHeight: 29,
  },
  welcomeSubtitle: {
    fontSize: 14,
    color: "#66706B",
    textAlign: "center",
    lineHeight: 21,
    marginTop: 8,
    maxWidth: 320,
  },
  promptsLabel: {
    fontSize: 12,
    fontWeight: "600",
    color: "#7E8782",
    textTransform: "uppercase",
    letterSpacing: 0.7,
    marginTop: 28,
    marginBottom: 12,
  },
  promptsGrid: {
    width: "100%",
    gap: 10,
  },
  promptCard: {
    backgroundColor: "#FFFFFF",
    borderRadius: 16,
    padding: 14,
    borderWidth: 1,
    borderColor: "#EAE3D9",
  },
  promptCardTitle: {
    fontSize: 13,
    fontWeight: "600",
    color: "#4A6B5B",
    marginBottom: 3,
  },
  promptCardText: {
    fontSize: 13,
    color: "#525B56",
    lineHeight: 18,
  },

  /* Chat List & Bubbles */
  chatList: {
    paddingHorizontal: 16,
    paddingTop: 16,
    paddingBottom: 12,
    gap: 14,
  },
  messageRow: {
    flexDirection: "row",
    alignItems: "flex-end",
    gap: 8,
  },
  userRow: {
    justifyContent: "flex-end",
  },
  modelRow: {
    justifyContent: "flex-start",
  },
  avatarBadge: {
    width: 30,
    height: 30,
    borderRadius: 15,
    backgroundColor: "#E9F0EC",
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 2,
  },
  bubble: {
    maxWidth: "80%",
    borderRadius: 20,
    paddingHorizontal: 15,
    paddingVertical: 11,
  },
  userBubble: {
    backgroundColor: "#5C7C6B",
    borderBottomRightRadius: 6,
  },
  modelBubble: {
    backgroundColor: "#FFFFFF",
    borderWidth: 1,
    borderColor: "#EAE3D9",
    borderBottomLeftRadius: 6,
  },
  bubbleText: {
    fontSize: 15,
    lineHeight: 22,
  },
  userText: {
    color: "#FFFFFF",
  },
  modelText: {
    color: "#2B332F",
  },
  timeText: {
    fontSize: 10,
    marginTop: 5,
    alignSelf: "flex-end",
  },
  userTime: {
    color: "rgba(255, 255, 255, 0.75)",
  },
  modelTime: {
    color: "#8E9691",
  },

  /* Loading */
  loadingRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
    marginTop: 6,
  },
  loadingBubble: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
    backgroundColor: "#FFFFFF",
    borderWidth: 1,
    borderColor: "#EAE3D9",
    borderRadius: 18,
    paddingHorizontal: 14,
    paddingVertical: 10,
  },
  loadingText: {
    fontSize: 13,
    color: "#6E7873",
    fontStyle: "italic",
  },

  /* Error */
  errorBanner: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
    marginHorizontal: 16,
    marginBottom: 8,
    paddingHorizontal: 12,
    paddingVertical: 10,
    borderRadius: 12,
    backgroundColor: "#F9ECEC",
    borderWidth: 1,
    borderColor: "#E8C7C7",
  },
  errorText: {
    flex: 1,
    fontSize: 13,
    color: "#8C3B3B",
  },

  /* Composer */
  composerWrapper: {
    paddingHorizontal: 14,
    paddingTop: 8,
    paddingBottom: 10,
    backgroundColor: "#FAF8F5",
    borderTopWidth: 1,
    borderTopColor: "#ECE6DD",
  },
  composerCard: {
    flexDirection: "row",
    alignItems: "flex-end",
    backgroundColor: "#FFFFFF",
    borderRadius: 24,
    borderWidth: 1,
    borderColor: "#E3DCD1",
    paddingLeft: 16,
    paddingRight: 6,
    paddingVertical: 6,
    gap: 8,
  },
  input: {
    flex: 1,
    fontSize: 15,
    color: "#2B332F",
    maxHeight: 110,
    paddingTop: Platform.OS === "ios" ? 8 : 6,
    paddingBottom: Platform.OS === "ios" ? 8 : 6,
  },
  sendButton: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: "#5C7C6B",
    alignItems: "center",
    justifyContent: "center",
  },
  sendButtonDisabled: {
    backgroundColor: "#C5D0CA",
  },
  disclaimer: {
    fontSize: 11,
    color: "#8A928D",
    textAlign: "center",
    marginTop: 7,
  },
});