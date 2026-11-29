import { Image } from "react-native";
import { supabase } from "./supabase";

// Cache da fotografia de perfil, partilhada entre as páginas
let cache: { path: string | null; url: string | null; expiresAt: number } | null =
  null;

let cacheUserId: string | null = null;

// Limpar a cache quando inicia sessão outro utilizador
export function syncProfilePhotoUser(userId: string | null) {
  if (userId && userId !== cacheUserId) {
    cache = null;
    cacheUserId = userId;
  }
}

export function getLastProfilePhotoUrl() {
  return cache && Date.now() < cache.expiresAt ? cache.url : undefined;
}

export function setProfilePhotoCache(path: string | null, url: string | null) {
  cache = { path, url, expiresAt: Date.now() + 50 * 60 * 1000 };
}

export function clearProfilePhotoCache() {
  cache = null;
  cacheUserId = null;
}

// Obter o link temporário da fotografia de perfil
export async function getProfilePhotoUrl(path?: string | null) {
  if (!path) {
    setProfilePhotoCache(null, null);
    return null;
  }

  if (cache && cache.path === path && Date.now() < cache.expiresAt) {
    return cache.url;
  }

  const { data, error } = await supabase.storage
    .from("profile-photos")
    .createSignedUrl(path, 3600);

  if (error) {
    console.error("Erro ao carregar fotografia:", error.message);
    return null;
  }

  setProfilePhotoCache(path, data.signedUrl);
  void Image.prefetch(data.signedUrl);

  return data.signedUrl;
}
