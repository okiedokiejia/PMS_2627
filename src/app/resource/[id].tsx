import { useEffect, useState } from "react";
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  ActivityIndicator,
  Linking,
} from "react-native";
import { router, useLocalSearchParams } from "expo-router";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { Ionicons } from "@react-native-vector-icons/ionicons";
import HelpButton from "../../components/helpButton";
import ProfileAvatar from "../../components/profileAvatar";
import {
  addFavorite,
  getCategory,
  getFavoriteIds,
  getResource,
  removeFavorite,
  type Resource,
} from "../../lib/resources";
import { showToast } from "../../lib/toast";
import { styles } from "../../styles/tabs/resource-detail.styles";
import BackArrow from "../../components/backArrow";
import { headerStyles } from "../../styles/header.styles";

export default function ResourceDetail() {
  const insets = useSafeAreaInsets();
  const { id } = useLocalSearchParams<{ id: string }>();

  const [resource, setResource] = useState<Resource | null>(null);
  const [loading, setLoading] = useState(true);
  const [isFavorite, setIsFavorite] = useState(false);
  const [savingFavorite, setSavingFavorite] = useState(false);

  useEffect(() => {
    const loadResource = async () => {
      try {
        const [data, favoriteIds] = await Promise.all([
          getResource(id),
          getFavoriteIds(),
        ]);

        setResource(data);
        setIsFavorite(favoriteIds.includes(id));
      } catch (error) {
        console.error("Erro ao carregar recurso:", error);
      } finally {
        setLoading(false);
      }
    };

    void loadResource();
  }, [id]);

  const goBack = () =>
    router.canGoBack() ? router.back() : router.replace("/resources");

  const openWebsite = async (url: string) => {
    try {
      await Linking.openURL(url);
    } catch {
      showToast(
        "Não foi possível abrir o website",
        "Tenta novamente mais tarde.",
        "error",
      );
    }
  };

  // Ligar para o contacto do recurso
  const callPhone = async (phone: string) => {
    try {
      await Linking.openURL(`tel:${phone.replace(/\s/g, "")}`);
    } catch {
      showToast(
        "Não foi possível ligar",
        `Marca o número ${phone} no teu telemóvel.`,
        "error",
      );
    }
  };

  // Guardar ou remover dos favoritos
  const toggleFavorite = async () => {
    setSavingFavorite(true);

    try {
      if (isFavorite) {
        await removeFavorite(id);
        setIsFavorite(false);
        showToast("Removido dos favoritos");
      } else {
        await addFavorite(id);
        setIsFavorite(true);
        showToast("Guardado nos favoritos");
      }
    } catch (error) {
      console.error("Erro ao atualizar favoritos:", error);
      showToast(
        isFavorite
          ? "Não foi possível remover dos favoritos"
          : "Não foi possível guardar nos favoritos",
        "Verifica a ligação à internet e tenta novamente.",
        "error",
      );
    } finally {
      setSavingFavorite(false);
    }
  };

  const renderContent = () => {
    if (loading) {
      return (
        <View style={styles.centered}>
          <ActivityIndicator size="large" color="#5886D2" />
        </View>
      );
    }

    if (!resource) {
      return (
        <View style={styles.centered}>
          <Ionicons name="cloud-offline-outline" size={44} color="#C0533A" />
          <Text style={styles.emptyText}>
            Não foi possível carregar este recurso. Verifica a ligação à
            internet e tenta novamente.
          </Text>
        </View>
      );
    }

    const category = getCategory(resource.category);
    // "Onde pedir" nos apoios que se pedem; "Entidade" nos restantes
    const providerLabel =
      resource.category === "rights" || resource.category === "social_support"
        ? "Onde pedir"
        : "Entidade";

    return (
      <>
        {/* ÍCONE DA CATEGORIA */}
        <View style={styles.hero}>
          <Ionicons name={category.icon} size={48} color="#5886D2" />
        </View>

        <View style={styles.tag}>
          <Text style={styles.tagText}>{category.label}</Text>
        </View>

        <Text style={styles.title}>{resource.title}</Text>
        <Text style={styles.description}>{resource.description}</Text>

        {/* INFORMAÇÕES */}
        {(resource.provider || resource.phone) && (
          <View style={styles.details}>
            {resource.provider && (
              <View style={styles.detailRow}>
                <Text style={styles.detailLabel}>{providerLabel}</Text>
                <Text style={styles.detailValue}>{resource.provider}</Text>
              </View>
            )}

            {resource.phone && (
              <View style={styles.detailRow}>
                <Text style={styles.detailLabel}>Contacto</Text>
                <View style={styles.phoneList}>
                  {/* Mostrar cada número em separado (separados por "/") */}
                  {resource.phone.split("/").map((phone) => (
                    <TouchableOpacity
                      key={phone.trim()}
                      style={styles.phoneValue}
                      onPress={() => void callPhone(phone.trim())}
                      activeOpacity={0.6}
                    >
                      <Ionicons name="call-outline" size={16} color="#5886D2" />
                      <Text style={styles.phoneText}>{phone.trim()}</Text>
                    </TouchableOpacity>
                  ))}
                </View>
              </View>
            )}
          </View>
        )}

        <View style={styles.spacer} />

        {/* BOTÕES */}
        <View style={styles.buttons}>
          {resource.website && (
            <TouchableOpacity
              style={styles.button}
              onPress={() => void openWebsite(resource.website!)}
              activeOpacity={0.8}
            >
              <Text style={styles.buttonText}>Abrir website</Text>
            </TouchableOpacity>
          )}

          <TouchableOpacity
            style={[styles.secondaryButton, savingFavorite && styles.disabled]}
            onPress={() => void toggleFavorite()}
            disabled={savingFavorite}
            activeOpacity={0.8}
          >
            <Ionicons
              name={isFavorite ? "bookmark" : "bookmark-outline"}
              size={18}
              color="#5886D2"
            />
            <Text style={styles.secondaryButtonText}>
              {isFavorite ? "Remover dos favoritos" : "Guardar nos favoritos"}
            </Text>
          </TouchableOpacity>
        </View>
      </>
    );
  };

  return (
    <View style={styles.screen}>
      {/* CABEÇALHO FIXO */}
      <View style={[styles.header, { height: insets.top + 60, paddingTop: insets.top }]}>
        <TouchableOpacity style={styles.backButton} onPress={goBack}
          accessibilityRole="button"
          accessibilityLabel="Voltar"
        >
          <BackArrow />
        </TouchableOpacity>

        <Text style={[headerStyles.title, styles.backTitle]}>Recurso</Text>

        <HelpButton style={styles.helpButton} />

        <TouchableOpacity
          style={styles.profileButton}
          onPress={() => router.push("/profile")}
          activeOpacity={0.75}
          accessibilityRole="button"
          accessibilityLabel="Perfil"
        >
          <ProfileAvatar size={34} />
        </TouchableOpacity>
      </View>

      <ScrollView
        contentContainerStyle={[
          styles.container,
          { paddingBottom: insets.bottom + 30 },
        ]}
        showsVerticalScrollIndicator={false}
      >
        {renderContent()}
      </ScrollView>
    </View>
  );
}
