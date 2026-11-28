
import { useCallback, useState, type ComponentProps } from "react";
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
    label: "Histórico de atividades",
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

function getInitials(name: string) {
  const parts = name.trim().split(/\s+/).filter(Boolean);

  if (parts.length === 0) return "";

  const first = parts[0][0];
  const last = parts.length > 1 ? parts[parts.length - 1][0] : "";

  return (first + last).toUpperCase();
}

export default function Profile() {
  const insets = useSafeAreaInsets();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [avatarUrl, setAvatarUrl] = useState<string | null>(null);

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

        if (avatarPath) {
          const { data: signedData, error: signedError } =
            await supabase.storage
              .from("profile-photos")
              .createSignedUrl(avatarPath, 3600);

          if (signedError) {
            console.error(
              "Erro ao carregar fotografia:",
              signedError.message,
            );
            setAvatarUrl(null);
          } else {
            setAvatarUrl(signedData.signedUrl);
          }
        } else {
          setAvatarUrl(null);
        }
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
          <View style={styles.avatar}>
            {avatarUrl ? (
              <Image source={{ uri: avatarUrl }} style={styles.avatarImage} />
            ) : name ? (
              <Text style={styles.avatarText}>{getInitials(name)}</Text>
            ) : (
              <Ionicons name="person" size={40} color="#5886D2" />
            )}
          </View>

          <Text style={styles.name}>{name}</Text>
          <Text style={styles.email}>{email}</Text>
        </View>

        {/* MENU */}
        <View style={styles.menu}>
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
