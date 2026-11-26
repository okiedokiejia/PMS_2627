import { useCallback, useRef, useState, type ComponentProps } from "react";
import { View, Text, TouchableOpacity, ScrollView, Image } from "react-native";
import { Ionicons } from "@react-native-vector-icons/ionicons";
import { router, useFocusEffect } from "expo-router";
import { supabase } from "../lib/supabase";
import CustomAlert from "../components/customAlert";
import { styles } from "../styles/tabs/profile.styles";

type IconName = ComponentProps<typeof Ionicons>["name"];

// Opção do menu do perfil
type MenuOption = {
  id: string;
  label: string;
  icon: IconName;
  route?: "/history" | "/edit-profile" | "/goals" | "/about";
};

// Opções do menu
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
  },
  {
    id: "about",
    label: "Sobre a aplicação",
    icon: "information-circle-outline",
    route: "/about",
  },
];

// Estado do alerta
type AlertState = {
  visible: boolean;
  title: string;
  message: string;
  type: "success" | "error" | "info";
  confirmText?: string;
  onConfirm?: () => void;
};

// Iniciais do nome para o avatar
function getInitials(name: string) {
  const parts = name.trim().split(/\s+/).filter(Boolean);

  if (parts.length === 0) {
    return "";
  }

  const first = parts[0][0];
  const last = parts.length > 1 ? parts[parts.length - 1][0] : "";

  return (first + last).toUpperCase();
}

export default function Profile() {
  // Dados da conta autenticada
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [avatarUrl, setAvatarUrl] = useState<string | null>(null);

  // Indica se a conta já foi apagada
  const accountDeleted = useRef(false);

  // Estado do alerta
  const [alertData, setAlertData] = useState<AlertState>({
    visible: false,
    title: "",
    message: "",
    type: "info",
  });

  // Fecha o alerta
  const closeAlert = () => {
    setAlertData((current) => ({ ...current, visible: false }));

    if (accountDeleted.current) {
      router.replace("/");
    }
  };

  // Carrega os dados sempre que o perfil fica visível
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
          const { data, error } = await supabase.storage
            .from("profile-photos")
            .createSignedUrl(avatarPath, 3600);

          if (error) {
            console.error("Erro ao carregar fotografia:", error.message);
            setAvatarUrl(null);
          } else {
            setAvatarUrl(data.signedUrl);
          }
        } else {
          setAvatarUrl(null);
        }
      };

      void loadUser();
    }, []),
  );

  // Informa que a página selecionada ainda não está disponível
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

  // Terminar sessão
  const handleLogout = () => {
    setAlertData({
      visible: true,
      title: "Terminar sessão?",
      message: "Terá de iniciar sessão novamente para usar a aplicação.",
      type: "info",
      confirmText: "Terminar sessão",
      onConfirm: async () => {
        closeAlert();

        const { error } = await supabase.auth.signOut();

        if (error) {
          console.error("Erro ao terminar sessão:", error.message);

          setAlertData({
            visible: true,
            title: "Erro",
            message: "Não foi possível terminar a sessão. Tente novamente.",
            type: "error",
          });

          return;
        }

        router.replace("/");
      },
    });
  };

  // Apagar conta
  const handleDeleteAccount = () => {
    setAlertData({
      visible: true,
      title: "Apagar conta?",
      message:
        "Esta ação é permanente. A sua conta e todos os seus registos serão eliminados.",
      type: "error",
      confirmText: "Apagar conta",
      onConfirm: () => void deleteAccount(),
    });
  };

  // Chama a função delete_own_account no Supabase
  const deleteAccount = async () => {
    closeAlert();

    const { error } = await supabase.rpc("delete_own_account");

    if (error) {
      console.error("Erro ao apagar conta:", error.code, error.message);

      setAlertData({
        visible: true,
        title: "Erro ao apagar conta",
        message:
          "Não foi possível apagar a conta. Verifique a ligação e tente novamente.",
        type: "error",
      });

      return;
    }

    // Limpa apenas a sessão guardada no dispositivo
    await supabase.auth.signOut({ scope: "local" });
    accountDeleted.current = true;

    setAlertData({
      visible: true,
      title: "Conta apagada",
      message: "A sua conta e os seus dados foram eliminados.",
      type: "success",
    });
  };

  return (
    <View style={styles.screen}>
      {/* BOTÃO VOLTAR */}
      <TouchableOpacity
        style={styles.backButton}
        onPress={() =>
          router.canGoBack() ? router.back() : router.replace("/home")
        }
      >
        <Ionicons name="arrow-back" size={30} color="#000000" />
      </TouchableOpacity>

      <Text style={styles.backTitle}>Perfil</Text>

      <ScrollView
        contentContainerStyle={styles.container}
        showsVerticalScrollIndicator={false}
      >
        {/* AVATAR, NOME E EMAIL */}
        <View style={styles.userInfo}>
          <View style={styles.avatar}>
            {avatarUrl ? (
              <Image
                source={{ uri: avatarUrl }}
                style={{
                  width: "100%",
                  height: "100%",
                  borderRadius: 45,
                }}
              />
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
          style={styles.deleteButton}
          onPress={handleDeleteAccount}
          activeOpacity={0.8}
        >
          <Text style={styles.buttonText}>Apagar conta</Text>
        </TouchableOpacity>
      </ScrollView>

      {/* ALERTA */}
      <CustomAlert
        visible={alertData.visible}
        title={alertData.title}
        message={alertData.message}
        type={alertData.type}
        confirmText={alertData.confirmText}
        onConfirm={alertData.onConfirm}
        onClose={closeAlert}
      />
    </View>
  );
}
