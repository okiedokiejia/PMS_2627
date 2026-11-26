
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
import CustomAlert from "../components/customAlert";
import { styles } from "../styles/tabs/notifications.styles";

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
        message: "Introduza uma hora válida no formato HH:MM (ex.: 20:00).",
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

      setAlertData({
        visible: true,
        title: "Erro",
        message: "Não foi possível guardar as preferências. Tente novamente.",
        type: "error",
      });
      return;
    }

    setAlertData({
      visible: true,
      title: "Preferências guardadas",
      message: "As suas preferências de notificações foram atualizadas.",
      type: "success",
    });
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
      <View style={styles.header}>
        <TouchableOpacity
          style={styles.backButton}
          onPress={() => router.back()}
        >
          <Ionicons name="arrow-back" size={26} color="#222222" />
        </TouchableOpacity>

        <Text style={styles.backTitle}>Notificações</Text>

        <TouchableOpacity
          style={styles.helpButton}
          onPress={() => router.push("/ajuda")}
          activeOpacity={0.75}
        >
          <Text style={styles.helpButtonText}>Ajuda</Text>
        </TouchableOpacity>
      </View>

      <ScrollView
        contentContainerStyle={styles.container}
        showsVerticalScrollIndicator={false}
      >
        <Text style={styles.description}>
          Personalize os lembretes que pretende receber da aplicação.
        </Text>

        {/* ATIVAR NOTIFICAÇÕES */}
        <View style={styles.mainOption}>
          <View style={styles.optionTextContainer}>
            <Text style={styles.mainOptionTitle}>
              Ativar notificações
            </Text>
            <Text style={styles.optionDescription}>
              Ative ou desative todos os lembretes da aplicação.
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
                Lembrete para registar como correu o seu dia.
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
                Lembrete para acompanhar as suas metas.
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
                Lembrete para fazer uma pausa e cuidar de si.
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
              Escolha a hora a que pretende receber os lembretes.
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
