
import { useEffect, useState } from "react";
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  Switch,
  TextInput,
  ActivityIndicator,
} from "react-native";
import { Ionicons } from "@react-native-vector-icons/ionicons";
import { router } from "expo-router";
import { supabase } from "../lib/supabase";
import HelpButton from "../components/helpButton";
import CustomAlert from "../components/customAlert";
import { showToast } from "../lib/toast";
import { styles } from "../styles/tabs/notifications.styles";
import BackArrow from "../components/backArrow";
import { headerStyles } from "../styles/header.styles";
import { useSafeAreaInsets } from "react-native-safe-area-context";

type NotificationPreferences = {
  enabled: boolean;
  dailyLog: boolean;
  weeklyGoals: boolean;
  breaks: boolean;
  reminderTime: string;
};

const DEFAULT_PREFERENCES: NotificationPreferences = {
  enabled: true,
  dailyLog: true,
  weeklyGoals: true,
  breaks: false,
  reminderTime: "20:00",
};

type AlertState = {
  visible: boolean;
  title: string;
  message: string;
  type: "success" | "error" | "info";
};

export default function Notifications() {
  const insets = useSafeAreaInsets();
  const [preferences, setPreferences] =
    useState<NotificationPreferences>(DEFAULT_PREFERENCES);

  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  const [alertData, setAlertData] = useState<AlertState>({
    visible: false,
    title: "",
    message: "",
    type: "info",
  });

  useEffect(() => {
    const loadPreferences = async () => {
      const { data, error } = await supabase.auth.getUser();

      if (error || !data.user) {
        router.replace("/");
        return;
      }

      const savedPreferences = data.user.user_metadata
        ?.notification_preferences as Partial<NotificationPreferences> | undefined;

      setPreferences({
        ...DEFAULT_PREFERENCES,
        ...savedPreferences,
      });

      setLoading(false);
    };

    void loadPreferences();
  }, []);

  const updatePreference = (
    key: keyof NotificationPreferences,
    value: boolean | string,
  ) => {
    setPreferences((current) => ({
      ...current,
      [key]: value,
    }));
  };

  const handleSave = async () => {
    if (!/^([01]\d|2[0-3]):[0-5]\d$/.test(preferences.reminderTime)) {
      setAlertData({
        visible: true,
        title: "Hora inválida",
        message: "Introduz uma hora válida no formato HH:MM (ex.: 20:00).",
        type: "error",
      });
      return;
    }

    setSaving(true);

    const { error } = await supabase.auth.updateUser({
      data: {
        notification_preferences: preferences,
      },
    });

    setSaving(false);

    if (error) {
      console.error("Erro ao guardar notificações:", error.message);

      showToast(
        "Não foi possível guardar as preferências",
        "Verifica a ligação à internet e tenta novamente.",
        "error",
      );
      return;
    }

    showToast("Preferências guardadas");
  };

  const closeAlert = () => {
    setAlertData((current) => ({
      ...current,
      visible: false,
    }));
  };

  if (loading) {
    return (
      <View style={styles.loadingContainer}>
        <ActivityIndicator size="large" color="#5886D2" />
      </View>
    );
  }

  return (
    <View style={styles.screen}>
      {/* CABEÇALHO */}
      <View style={[styles.header, { height: insets.top + 60, paddingTop: insets.top }]}>
        <TouchableOpacity
          style={styles.backButton}
          onPress={() => router.back()}
          accessibilityRole="button"
          accessibilityLabel="Voltar"
        >
          <BackArrow />
        </TouchableOpacity>

        <Text style={[headerStyles.title, styles.backTitle]}>Notificações</Text>

        <HelpButton style={styles.helpButton} />
      </View>

      <ScrollView
        contentContainerStyle={[
          styles.container,
          { paddingBottom: insets.bottom + 40 },
        ]}
        showsVerticalScrollIndicator={false}
      >
        <Text style={styles.description}>
          Personaliza os lembretes que queres receber da aplicação.
        </Text>

        {/* ATIVAR NOTIFICAÇÕES */}
        <View style={styles.mainOption}>
          <View style={styles.optionTextContainer}>
            <Text style={styles.mainOptionTitle}>
              Ativar notificações
            </Text>
            <Text style={styles.optionDescription}>
              Ativa ou desativa todos os lembretes da aplicação.
            </Text>
          </View>

          <Switch
            value={preferences.enabled}
            onValueChange={(value) =>
              updatePreference("enabled", value)
            }
            trackColor={{ false: "#D9D9D9", true: "#A9C2EB" }}
            thumbColor={preferences.enabled ? "#5886D2" : "#F4F3F4"}
          />
        </View>

        {/* LEMBRETES */}
        <Text style={styles.sectionTitle}>Lembretes</Text>

        <View style={styles.optionsCard}>
          <View style={styles.option}>
            <View style={styles.optionTextContainer}>
              <Text style={styles.optionTitle}>Registo diário</Text>
              <Text style={styles.optionDescription}>
                Lembrete para registar como correu o teu dia.
              </Text>
            </View>

            <Switch
              value={preferences.dailyLog}
              onValueChange={(value) =>
                updatePreference("dailyLog", value)
              }
              disabled={!preferences.enabled}
              trackColor={{ false: "#D9D9D9", true: "#A9C2EB" }}
              thumbColor={preferences.dailyLog ? "#5886D2" : "#F4F3F4"}
            />
          </View>

          <View style={styles.separator} />

          <View style={styles.option}>
            <View style={styles.optionTextContainer}>
              <Text style={styles.optionTitle}>Metas semanais</Text>
              <Text style={styles.optionDescription}>
                Lembrete para acompanhar as tuas metas.
              </Text>
            </View>

            <Switch
              value={preferences.weeklyGoals}
              onValueChange={(value) =>
                updatePreference("weeklyGoals", value)
              }
              disabled={!preferences.enabled}
              trackColor={{ false: "#D9D9D9", true: "#A9C2EB" }}
              thumbColor={preferences.weeklyGoals ? "#5886D2" : "#F4F3F4"}
            />
          </View>

          <View style={styles.separator} />

          <View style={styles.option}>
            <View style={styles.optionTextContainer}>
              <Text style={styles.optionTitle}>Pausas e autocuidado</Text>
              <Text style={styles.optionDescription}>
                Lembrete para fazer uma pausa e cuidar de ti.
              </Text>
            </View>

            <Switch
              value={preferences.breaks}
              onValueChange={(value) =>
                updatePreference("breaks", value)
              }
              disabled={!preferences.enabled}
              trackColor={{ false: "#D9D9D9", true: "#A9C2EB" }}
              thumbColor={preferences.breaks ? "#5886D2" : "#F4F3F4"}
            />
          </View>
        </View>

        {/* HORÁRIO */}
        <Text style={styles.sectionTitle}>Horário dos lembretes</Text>

        <View
          style={[
            styles.timeCard,
            !preferences.enabled && styles.disabledOption,
          ]}
        >
          <View style={styles.timeTextContainer}>
            <Text style={styles.optionTitle}>Hora preferida</Text>
            <Text style={styles.optionDescription}>
              Escolhe a hora a que queres receber os lembretes.
            </Text>
          </View>

          <View style={styles.timeInputContainer}>
            <Ionicons name="time-outline" size={20} color="#5886D2" />

            <TextInput
              style={styles.timeInput}
              value={preferences.reminderTime}
              onChangeText={(value) =>
                updatePreference("reminderTime", value)
              }
              editable={preferences.enabled}
              keyboardType="numbers-and-punctuation"
              maxLength={5}
              placeholder="20:00"
              placeholderTextColor="#999999"
            />
          </View>
        </View>

        {/* GUARDAR */}
        <TouchableOpacity
          style={[
            styles.saveButton,
            saving && styles.saveButtonDisabled,
          ]}
          onPress={handleSave}
          disabled={saving}
          activeOpacity={0.8}
        >
          {saving ? (
            <ActivityIndicator color="#FFFFFF" />
          ) : (
            <Text style={styles.saveButtonText}>
              Guardar alterações
            </Text>
          )}
        </TouchableOpacity>
      </ScrollView>

      <CustomAlert
        visible={alertData.visible}
        title={alertData.title}
        message={alertData.message}
        type={alertData.type}
        onClose={closeAlert}
      />
    </View>
  );
}
