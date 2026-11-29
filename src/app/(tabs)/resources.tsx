import { useCallback, useEffect, useState } from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  ScrollView,
  ActivityIndicator,
} from "react-native";
import { router, useFocusEffect, useLocalSearchParams } from "expo-router";
import { Ionicons } from "@react-native-vector-icons/ionicons";
import HeaderActions from "../../components/headerActions";
import TabPageTitle from "../../components/tabPageTitle";
import {
  CATEGORIES,
  getCategory,
  getFavoriteIds,
  getResources,
  type Resource,
  type ResourceCategory,
} from "../../lib/resources";
import { styles } from "../../styles/tabs/resources.styles";

type Filter = ResourceCategory | "all" | "favorites";

const FILTERS: { value: Filter; label: string }[] = [
  { value: "all", label: "Todos" },
  { value: "favorites", label: "Favoritos" },
  ...CATEGORIES.map(({ value, filterLabel }) => ({ value, label: filterLabel })),
];

// Texto com o número de recursos
function countLabel(total: number) {
  return total === 1 ? "1 recurso" : `${total} recursos`;
}

// Comparar textos sem distinguir maiúsculas nem acentos
function normalize(text: string) {
  return text
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "");
}

export default function Resources() {
  const params = useLocalSearchParams<{ category?: ResourceCategory }>();

  const [resources, setResources] = useState<Resource[]>([]);
  const [favoriteIds, setFavoriteIds] = useState<string[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState<Filter>("all");

  // Abrir já filtrado quando vem de outra página (ex.: direitos do cuidador)
  useEffect(() => {
    if (params.category) {
      setFilter(params.category);
      // Limpar para voltar a funcionar na próxima vez que se abrir assim
      router.setParams({ category: undefined });
    }
  }, [params.category]);

  const loadData = useCallback(async () => {
    setError(false);

    try {
      const [allResources, favorites] = await Promise.all([
        getResources(),
        getFavoriteIds(),
      ]);

      setResources(allResources);
      setFavoriteIds(favorites);
    } catch (loadError) {
      console.error("Erro ao carregar recursos:", loadError);
      setError(true);
    } finally {
      setLoading(false);
    }
  }, []);

  // Atualizar ao voltar à página (os favoritos podem ter mudado)
  useFocusEffect(
    useCallback(() => {
      void loadData();
    }, [loadData]),
  );

  const query = normalize(search.trim());

  const visibleResources = resources.filter((resource) => {
    const matchesFilter =
      filter === "all" ||
      (filter === "favorites"
        ? favoriteIds.includes(resource.id)
        : resource.category === filter);
    const matchesSearch =
      !query ||
      normalize(resource.title).includes(query) ||
      normalize(resource.summary).includes(query);

    return matchesFilter && matchesSearch;
  });

  const renderMessage = (
    icon: "book-outline" | "bookmark-outline",
    message: string,
  ) => (
    <View style={styles.centered}>
      <Ionicons name={icon} size={44} color="#5886D2" />
      <Text style={styles.emptyText}>{message}</Text>
    </View>
  );

  const renderContent = () => {
    if (loading) {
      return (
        <View style={styles.centered}>
          <ActivityIndicator size="large" color="#5886D2" />
        </View>
      );
    }

    if (error) {
      return (
        <View style={styles.centered}>
          <Ionicons name="cloud-offline-outline" size={44} color="#C0533A" />
          <Text style={styles.emptyText}>
            Não foi possível carregar os recursos. Verifica a ligação à internet
            e tenta novamente.
          </Text>

          <TouchableOpacity
            style={styles.retryButton}
            onPress={() => {
              setLoading(true);
              void loadData();
            }}
            activeOpacity={0.8}
          >
            <Text style={styles.retryButtonText}>Tentar novamente</Text>
          </TouchableOpacity>
        </View>
      );
    }

    if (resources.length === 0) {
      return renderMessage("book-outline", "Não existem recursos de momento.");
    }

    // Sem pesquisa e em "Todos": mostrar as categorias
    if (filter === "all" && !query) {
      return (
        <View style={styles.list}>
          <Text style={styles.sectionTitle}>Categorias</Text>

          {CATEGORIES.map((category) => (
            <TouchableOpacity
              key={category.value}
              style={styles.card}
              onPress={() => setFilter(category.value)}
              activeOpacity={0.7}
            >
              <View style={styles.cardIcon}>
                <Ionicons name={category.icon} size={22} color="#5886D2" />
              </View>

              <View style={styles.cardText}>
                <Text style={styles.cardTitle}>{category.label}</Text>
                <Text style={styles.cardSummary}>{category.description}</Text>
                <Text style={styles.cardCount}>
                  {countLabel(
                    resources.filter((r) => r.category === category.value).length,
                  )}
                </Text>
              </View>

              <Ionicons name="arrow-forward" size={22} color="#777777" />
            </TouchableOpacity>
          ))}
        </View>
      );
    }

    if (visibleResources.length === 0) {
      if (filter === "favorites" && !query) {
        return renderMessage(
          "bookmark-outline",
          "Ainda não guardaste recursos. Abre um recurso e carrega em \"Guardar nos favoritos\".",
        );
      }

      return renderMessage(
        "book-outline",
        query
          ? "Não encontrámos recursos para esta pesquisa."
          : "Não existem recursos nesta categoria de momento.",
      );
    }

    // Título da lista, para se saber onde se está
    const listTitle =
      filter === "favorites"
        ? "Favoritos"
        : filter === "all"
          ? "Resultados da pesquisa"
          : getCategory(filter).label;

    return (
      <View style={styles.list}>
        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>{listTitle}</Text>
          <Text style={styles.sectionCount}>
            {countLabel(visibleResources.length)}
          </Text>
        </View>

        {visibleResources.map((resource) => (
          <TouchableOpacity
            key={resource.id}
            style={styles.card}
            onPress={() =>
              router.push({
                pathname: "/resource/[id]",
                params: { id: resource.id },
              })
            }
            activeOpacity={0.7}
          >
            <View style={styles.cardText}>
              {/* Mostrar a categoria quando a lista mistura várias */}
              {filter === "favorites" || filter === "all" ? (
                <Text style={styles.resourceCategory}>
                  {getCategory(resource.category).label}
                </Text>
              ) : null}
              <Text style={styles.cardTitle}>{resource.title}</Text>
              <Text style={styles.cardSummary}>{resource.summary}</Text>

              {/* CONTACTOS DISPONÍVEIS */}
              {(resource.phone || resource.website) && (
                <View style={styles.cardDetails}>
                  {resource.phone && (
                    <View style={styles.cardDetail}>
                      <Ionicons name="call-outline" size={13} color="#5886D2" />
                      <Text style={styles.cardDetailText}>Telefone</Text>
                    </View>
                  )}
                  {resource.website && (
                    <View style={styles.cardDetail}>
                      <Ionicons name="globe-outline" size={13} color="#5886D2" />
                      <Text style={styles.cardDetailText}>Site</Text>
                    </View>
                  )}
                </View>
              )}
            </View>

            {favoriteIds.includes(resource.id) && (
              <Ionicons name="bookmark" size={18} color="#5886D2" />
            )}
            <Ionicons name="arrow-forward" size={22} color="#777777" />
          </TouchableOpacity>
        ))}
      </View>
    );
  };

  return (
    <ScrollView
      contentContainerStyle={styles.container}
      keyboardShouldPersistTaps="handled"
    >
      {/* CABEÇALHO */}
      <View style={styles.header}>
        <TabPageTitle title="Recursos" />
        <HeaderActions />
      </View>

      {/* PESQUISA */}
      <View style={styles.searchBox}>
        <Ionicons name="search-outline" size={20} color="#888888" />
        <TextInput
          style={styles.searchInput}
          value={search}
          onChangeText={setSearch}
          placeholder="Procurar recursos"
          placeholderTextColor="#999999"
          returnKeyType="search"
        />
        {search.length > 0 && (
          <TouchableOpacity onPress={() => setSearch("")}>
            <Ionicons name="close-circle" size={20} color="#BBBBBB" />
          </TouchableOpacity>
        )}
      </View>

      {/* FILTROS */}
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        style={styles.filters}
        contentContainerStyle={styles.filtersContent}
      >
        {FILTERS.map((item) => {
          const isSelected = filter === item.value;

          return (
            <TouchableOpacity
              key={item.value}
              style={[styles.chip, isSelected && styles.chipSelected]}
              onPress={() => setFilter(item.value)}
              activeOpacity={0.7}
            >
              <Text
                style={[styles.chipText, isSelected && styles.chipTextSelected]}
              >
                {item.label}
              </Text>
            </TouchableOpacity>
          );
        })}
      </ScrollView>

      {renderContent()}
    </ScrollView>
  );
}
