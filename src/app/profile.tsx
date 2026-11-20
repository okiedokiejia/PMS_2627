import { useEffect, useRef, useState, type ComponentProps } from "react";
import {
  View,
  Text,
  TouchableOpacity,
  ScrollView,
  StyleSheet,
} from "react-native";
import { Ionicons } from "@react-native-vector-icons/ionicons";
import { router } from "expo-router";
import { supabase } from "../../../lib/supabase";
import CustomAlert from "../../../components/customAlert";

type IconName = ComponentProps<typeof Ionicons>["name"];

// Opção do menu do perfil
type MenuOption = {
  id: string;
  label: string;
  icon: IconName;
};

// Opções do menu (páginas ainda por implementar)
const MENU_OPTIONS: MenuOption[] = [
  { id: "edit", label: "Editar dados pessoais", icon: "person-outline" },
  { id: "history", label: "Histórico de atividades", icon: "time-outline" },
  { id: "goals", label: "As minhas metas", icon: "flag-outline" },
  {
    id: "notifications",
    label: "Notificações",
    icon: "notifications-outline",
  },
  {
    id: "about",
    label: "Sobre a aplicação",
    icon: "information-circle-outline",
  },
];

// Estado do alerta (com onConfirm passa a confirmação)
type AlertState = {
  visible: boolean;
  title: string;
  message: string;
  type: "success" | "error" | "info";
  confirmText?: string;
  onConfirm?: () => void;
};

// Iniciais do nome para o avatar (ex.: "Paula Silva" -> "PS")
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

  // Indica se a conta já foi apagada
  const accountDeleted = useRef(false);

  // Estado do alerta (informativo ou de confirmação)
  const [alertData, setAlertData] = useState<AlertState>({
    visible: false,
    title: "",
    message: "",
    type: "info",
  });

  // Fecha o alerta (após apagar a conta, volta ao ecrã inicial)
  const closeAlert = () => {
    setAlertData((current) => ({ ...current, visible: false }));

    if (accountDeleted.current) {
      router.replace("/");
    }
  };

  // Carrega o nome e o email da sessão atual
  useEffect(() => {
    const loadUser = async () => {
      const { data } = await supabase.auth.getUser();

      setName(data.user?.user_metadata?.full_name ?? "");
      setEmail(data.user?.email ?? "");
    };

    void loadUser();
  }, []);

  // Informa que a página selecionada ainda não está disponível
  const handleOptionPress = (option: MenuOption) => {
    setAlertData({
      visible: true,
      title: "Em breve",
      message: `A página "${option.label}" ainda está em desenvolvimento.`,
      type: "info",
    });
  };

  // Pede confirmação, termina a sessão e redireciona para o login
  const handleLogout = () => {
    setAlertData({
      visible: true,
      title: "Terminar sessão?",
      message: "Terá de iniciar sessão novamente para usar a aplicação.",
      type: "info",
      confirmText: "Terminar sessão",
      onConfirm: async () => {
        closeAlert();
        await supabase.auth.signOut();
        router.replace("/login");
      },
    });
  };

  // Pede confirmação e apaga a conta e os registos do utilizador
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

    // A conta já não existe: limpa apenas a sessão guardada no dispositivo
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
            {name ? (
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

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: "#FFFFFF",
  },

  container: {
    flexGrow: 1,
    paddingHorizontal: 25,
    paddingTop: 115,
    paddingBottom: 40,
  },

  backButton: {
    position: "absolute",
    top: 55,
    left: 15,
    zIndex: 1,
    padding: 10,
  },

  backTitle: {
    position: "absolute",
    top: 68,
    left: 65,
    zIndex: 1,
    fontSize: 17,
    fontWeight: "600",
    color: "#000000",
  },

  userInfo: {
    alignItems: "center",
    marginBottom: 30,
  },

  avatar: {
    width: 90,
    height: 90,
    borderRadius: 45,
    borderWidth: 2,
    borderColor: "#5886D2",
    backgroundColor: "#E3EBF8",
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 12,
  },

  avatarText: {
    fontSize: 30,
    fontWeight: "bold",
    color: "#5886D2",
  },

  name: {
    fontSize: 22,
    fontWeight: "bold",
    color: "#5886D2",
    marginBottom: 4,
  },

  email: {
    fontSize: 14,
    color: "#777777",
  },

  menu: {
    gap: 14,
  },

  menuItem: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
    backgroundColor: "#FFFFFF",
    borderWidth: 1,
    borderColor: "#E5E5E5",
    borderRadius: 15,
    paddingVertical: 16,
    paddingHorizontal: 18,
    shadowColor: "#000000",
    shadowOpacity: 0.05,
    shadowRadius: 4,
    shadowOffset: { width: 0, height: 2 },
    elevation: 1,
  },

  menuLabel: {
    flex: 1,
    fontSize: 15,
    color: "#333333",
  },

  spacer: {
    flex: 1,
    minHeight: 40,
  },

  logoutButton: {
    backgroundColor: "#5886D2",
    padding: 15,
    borderRadius: 30,
    alignItems: "center",
    marginBottom: 12,
  },

  deleteButton: {
    backgroundColor: "#E8663D",
    padding: 15,
    borderRadius: 30,
    alignItems: "center",
  },

  buttonText: {
    color: "#FFFFFF",
    fontSize: 16,
    fontWeight: "bold",
  },
});
