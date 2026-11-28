import type { ComponentProps } from "react";
import type { Ionicons } from "@react-native-vector-icons/ionicons";
import { supabase } from "./supabase";

export type ResourceCategory =
  | "mental_health"
  | "rights"
  | "social_support"
  | "caregiver_networks"
  | "daily_life";

export type Resource = {
  id: string;
  category: ResourceCategory;
  title: string;
  summary: string;
  description: string;
  provider: string | null;
  phone: string | null;
  website: string | null;
};

type IconName = ComponentProps<typeof Ionicons>["name"];

// Categorias, pela ordem em que aparecem
export const CATEGORIES: {
  value: ResourceCategory;
  label: string;
  // Nome curto usado nos filtros
  filterLabel: string;
  description: string;
  icon: IconName;
}[] = [
  {
    value: "mental_health",
    label: "Saúde mental",
    filterLabel: "Saúde mental",
    description: "Apoio psicológico e bem-estar",
    icon: "heart-outline",
  },
  {
    value: "rights",
    label: "Direitos do cuidador",
    filterLabel: "Direitos",
    description: "Estatuto do cuidador informal",
    icon: "document-text-outline",
  },
  {
    value: "social_support",
    label: "Apoio social",
    filterLabel: "Apoio social",
    description: "Serviços e ajudas na comunidade",
    icon: "hand-left-outline",
  },
  {
    value: "caregiver_networks",
    label: "Redes de cuidadores",
    filterLabel: "Redes",
    description: "Grupos e partilha de experiências",
    icon: "people-outline",
  },
  {
    value: "daily_life",
    label: "Cuidar no dia a dia",
    filterLabel: "Dia a dia",
    description: "Dicas práticas de informação",
    icon: "sunny-outline",
  },
];

export function getCategory(value: ResourceCategory) {
  return CATEGORIES.find((category) => category.value === value) ?? CATEGORIES[0];
}

const RESOURCE_COLUMNS =
  "id, category, title, summary, description, provider, phone, website";

// Buscar todos os recursos
export async function getResources(): Promise<Resource[]> {
  const { data, error } = await supabase
    .from("resources")
    .select(RESOURCE_COLUMNS)
    .order("sort_order");

  if (error) {
    throw error;
  }

  return data ?? [];
}

// Buscar um recurso (ou null se não existir)
export async function getResource(id: string): Promise<Resource | null> {
  const { data, error } = await supabase
    .from("resources")
    .select(RESOURCE_COLUMNS)
    .eq("id", id)
    .maybeSingle();

  if (error) {
    throw error;
  }

  return data;
}

// Ids dos recursos guardados nos favoritos
export async function getFavoriteIds(): Promise<string[]> {
  const { data, error } = await supabase
    .from("resource_favorites")
    .select("resource_id");

  if (error) {
    throw error;
  }

  return (data ?? []).map((favorite) => favorite.resource_id);
}

export async function addFavorite(resourceId: string) {
  const { error } = await supabase
    .from("resource_favorites")
    .insert({ resource_id: resourceId });

  if (error) {
    throw error;
  }
}

export async function removeFavorite(resourceId: string) {
  const { error } = await supabase
    .from("resource_favorites")
    .delete()
    .eq("resource_id", resourceId);

  if (error) {
    throw error;
  }
}
