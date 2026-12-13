
import { useCallback, useEffect, useState, type ComponentProps } from "react";
import {
  View,
  Text,
  TouchableOpacity,
  ScrollView,
  Image,
} from "react-native";
import { Ionicons } from "@react-native-vector-icons/ionicons";
import { router, useFocusEffect } from "expo-router";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { supabase } from "../lib/supabase";
import HelpButton from "../components/helpButton";
import { deleteOwnAccount } from "../lib/account";
import { showToast } from "../lib/toast";
import {
  clearProfilePhotoCache,
  getLastProfilePhotoUrl,
  getProfilePhotoUrl,
} from "../lib/profilePhoto";
import CustomAlert from "../components/customAlert";
import { styles } from "../styles/tabs/profile.styles";
import BackArrow from "../components/backArrow";
import { headerStyles } from "../styles/header.styles";

type IconName = ComponentProps<typeof Ionicons>["name"];

type MenuOption = {
  id: string;
  label: string;
  icon: IconName;
  route?: "/edit-profile" | "/history" | "/goals" | "/notifications" | "/about";
};

const MENU_OPTIONS: MenuOption[] = [
  {
    id: "edit",
    label: "Editar dados pessoais",
    icon: "person-outline",
    route: "/edit-profile",
  },
  {
    id: "history",
    label: "Histórico de registos",
    icon: "time-outline",
    route: "/history",
  },
  {
    id: "goals",
    label: "As minhas metas",
    icon: "flag-outline",
    route: "/goals",
  },
  {
    id: "notifications",
    label: "Notificações",
    icon: "notifications-outline",
    route: "/notifications",
  },
  {
    id: "about",
    label: "Sobre a aplicação",
    icon: "information-circle-outline",
    route: "/about",
  },
];

type AlertState = {
  visible: boolean;
  title: string;
  message: string;
  type: "success" | "error" | "info" | "warning";
  confirmText?: string;
  cancelText?: string;
  buttonText?: string;
  onConfirm?: () => void;
};

function formatPrivacyDate(value: string) {
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return "";

  return date.toLocaleDateString([], {
    day: "2-digit",
    month: "2-digit",
    year: "numeric",
  });
}

export default function Profile() {
  const insets = useSafeAreaInsets();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [avatarUrl, setAvatarUrl] = useState<string | null | undefined>(
    getLastProfilePhotoUrl,
  );
  const [photoFailed, setPhotoFailed] = useState(false);
  const [privacyAcceptedAt, setPrivacyAcceptedAt] = useState<string | null>(
    null,
  );

  // Mostrar o ícone predefinido se a fotografia demorar a carregar
  useEffect(() => {
    const timeout = setTimeout(() => {
      setAvatarUrl((current) => (current === undefined ? null : current));
    }, 3000);

    return () => clearTimeout(timeout);
  }, []);

  const [deleting, setDeleting] = useState(false);

  const [alertData, setAlertData] = useState<AlertState>({
    visible: false,
    title: "",
    message: "",
    type: "info",
  });

  const closeAlert = () => {
    setAlertData((current) => ({ ...current, visible: false }));
  };

  useFocusEffect(
    useCallback(() => {
      const loadUser = async () => {
        const { data, error } = await supabase.auth.getUser();

        if (error || !data.user) {
          router.replace("/");
          return;
        }

        const user = data.user;
        const fullName = user.user_metadata?.full_name ?? "";

        setName(fullName.trim() || user.email?.split("@")[0] || "Utilizador");
        setEmail(user.email ?? "");

        const avatarPath = user.user_metadata?.avatar_path;
        const acceptedAt =
          user.user_metadata?.privacy_policy_accepted === true &&
          typeof user.user_metadata?.privacy_policy_accepted_at === "string"
            ? user.user_metadata.privacy_policy_accepted_at
            : null;

        setPhotoFailed(false);
        setAvatarUrl(await getProfilePhotoUrl(avatarPath));
        setPrivacyAcceptedAt(acceptedAt);
      };

      void loadUser();
    }, []),
  );

  const handleOptionPress = (option: MenuOption) => {
    if (option.route) {
      router.push(option.route);
      return;
    }

    setAlertData({
      visible: true,
      title: "Em breve",
      message: `A página "${option.label}" ainda está em desenvolvimento.`,
      type: "info",
    });
  };

  const handleLogout = () => {
    setAlertData({
      visible: true,
      title: "Terminar sessão?",
      message: "Vais ter de iniciar sessão novamente para usar a aplicação.",
      type: "info",
      confirmText: "Terminar sessão",
      onConfirm: async () => {
        closeAlert();

        const { error } = await supabase.auth.signOut();

        if (error) {
          console.error("Erro ao terminar sessão:", error.message);

          showToast(
            "Não foi possível terminar a sessão",
            "Verifica a ligação à internet e tenta novamente.",
            "error",
          );

          return;
        }

        showToast("Sessão terminada", "Até breve!", "success");
        router.replace("/");
      },
    });
  };

  const handleDeleteAccount = () => {
    setAlertData({
      visible: true,
      title: "Apagar conta?",
      message: "Todos os teus dados serão eliminados. Esta ação não pode ser desfeita.",
      type: "warning",
      confirmText: "Apagar conta",
      onConfirm: () => void deleteAccount(),
    });
  };

  // Apagar a conta
  const deleteAccount = async () => {
    closeAlert();
    setDeleting(true);

    try {
      await deleteOwnAccount();
    } catch (error) {
      console.error("Erro ao apagar conta:", error);
      setDeleting(false);

      showToast(
        "Não foi possível apagar a conta",
        "Verifica a ligação à internet e tenta novamente.",
        "error",
      );

      return;
    }

    showToast(
      "Conta apagada",
      "A tua conta e todos os teus dados foram eliminados. Obrigado por teres feito parte do Cuidar de Quem Cuida. Cuida de ti.",
      "success",
      6000,
    );

    clearProfilePhotoCache();
    await supabase.auth.signOut({ scope: "local" });
    router.replace("/");
  };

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
            router.canGoBack() ? router.back() : router.replace("/home")
          }
          accessibilityRole="button"
          accessibilityLabel="Voltar"
        >
          <BackArrow />
        </TouchableOpacity>

        <Text style={[headerStyles.title, styles.backTitle]}>Perfil</Text>

        <HelpButton style={styles.helpButton} />
      </View>

      <ScrollView
        contentContainerStyle={[
          styles.container,
          { paddingBottom: insets.bottom + 20 },
        ]}
        showsVerticalScrollIndicator={false}
      >
        {/* AVATAR, NOME E EMAIL */}
        <View style={styles.userInfo}>
          <View
            style={[
              styles.avatar,
              (!avatarUrl || photoFailed) && styles.avatarEmpty,
            ]}
          >
            {avatarUrl && !photoFailed ? (
              <Image
                source={{ uri: avatarUrl }}
                style={styles.avatarImage}
                onError={() => setPhotoFailed(true)}
              />
            ) : avatarUrl !== undefined ? (
              <Ionicons name="person-circle" size={90} color="#5886D2" />
            ) : null}
          </View>

          <Text style={styles.name}>{name}</Text>
          <Text style={styles.email}>{email}</Text>
        </View>

        {/* POLÍTICA DE PRIVACIDADE */}
        <View style={styles.privacyCard}>
          <View style={styles.privacyHeader}>
            <View style={styles.privacyIcon}>
              <Ionicons
                name={
                  privacyAcceptedAt
                    ? "checkmark-circle"
                    : "shield-checkmark-outline"
                }
                size={22}
                color="#5886D2"
              />
            </View>
            <View style={styles.privacyTextContainer}>
              <Text style={styles.privacyTitle}>
                Política de Privacidade
              </Text>
              <Text style={styles.privacyStatus}>
                {privacyAcceptedAt
                  ? `Aceite em ${formatPrivacyDate(privacyAcceptedAt)}`
                  : "Ainda não aceite"}
              </Text>
            </View>
          </View>

          <TouchableOpacity
            style={styles.acceptPrivacyButton}
            onPress={() => router.push("/privacy")}
            activeOpacity={0.8}
          >
            <Text style={styles.acceptPrivacyButtonText}>
              {privacyAcceptedAt
                ? "Ver Política de Privacidade"
                : "Ler e aceitar Política"}
            </Text>
          </TouchableOpacity>
        </View>

        {/* MENU */}
        <View style={[styles.menu, { marginTop: 12 }]}>
          {MENU_OPTIONS.map((option) => (
            <TouchableOpacity
              key={option.id}
              style={styles.menuItem}
              onPress={() => handleOptionPress(option)}
              activeOpacity={0.7}
            >
              <Ionicons name={option.icon} size={22} color="#5886D2" />
              <Text style={styles.menuLabel}>{option.label}</Text>
              <Ionicons name="arrow-forward" size={22} color="#777777" />
            </TouchableOpacity>
          ))}
        </View>

        <View style={styles.spacer} />

        {/* TERMINAR SESSÃO */}
        <TouchableOpacity
          style={styles.logoutButton}
          onPress={handleLogout}
          activeOpacity={0.8}
        >
          <Text style={styles.buttonText}>Terminar sessão</Text>
        </TouchableOpacity>

        {/* APAGAR CONTA */}
        <TouchableOpacity
          style={[styles.deleteButton, deleting && { opacity: 0.6 }]}
          onPress={handleDeleteAccount}
          disabled={deleting}
          activeOpacity={0.8}
        >
          <Text style={styles.buttonText}>
            {deleting ? "A apagar conta..." : "Apagar conta"}
          </Text>
        </TouchableOpacity>
      </ScrollView>

      <CustomAlert
        visible={alertData.visible}
        title={alertData.title}
        message={alertData.message}
        type={alertData.type}
        confirmText={alertData.confirmText}
        cancelText={alertData.cancelText}
        buttonText={alertData.buttonText}
        onConfirm={alertData.onConfirm}
        onClose={closeAlert}
      />
    </View>
  );
}
