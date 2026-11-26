import { supabase } from "./supabase";

const PHOTOS_BUCKET = "profile-photos";
const PAGE_SIZE = 100;

// Apagar as fotografias de perfil do utilizador
async function deleteAllUserPhotos(userId: string) {
  const bucket = supabase.storage.from(PHOTOS_BUCKET);
  const paths: string[] = [];
  let offset = 0;

  while (true) {
    const { data, error } = await bucket.list(userId, {
      limit: PAGE_SIZE,
      offset,
    });

    if (error) {
      throw error;
    }

    // Ignorar pastas
    for (const file of data ?? []) {
      if (file.id !== null) {
        paths.push(`${userId}/${file.name}`);
      }
    }

    if (!data || data.length < PAGE_SIZE) {
      break;
    }

    offset += data.length;
  }

  if (paths.length > 0) {
    const { error } = await bucket.remove(paths);

    if (error) {
      throw error;
    }
  }
}

// Apagar a conta e todos os dados do utilizador
export async function deleteOwnAccount() {
  const { data, error: userError } = await supabase.auth.getUser();

  if (userError || !data.user) {
    throw new Error("Sessão expirada. Inicia sessão novamente.");
  }

  await deleteAllUserPhotos(data.user.id);

  // Apagar registos, metas e conta no Supabase
  const { error } = await supabase.rpc("delete_own_account");

  if (error) {
    throw error;
  }
}
