import { useCallback, useState } from "react";
import { Image, View } from "react-native";
import { useFocusEffect } from "expo-router";
import { Ionicons } from "@react-native-vector-icons/ionicons";
import { supabase } from "../lib/supabase";
import {
  getLastProfilePhotoUrl,
  getProfilePhotoUrl,
} from "../lib/profilePhoto";

type ProfileAvatarProps = {
  size?: number;
};

export default function ProfileAvatar({ size = 42 }: ProfileAvatarProps) {
  const [avatarUrl, setAvatarUrl] = useState<string | null | undefined>(
    getLastProfilePhotoUrl,
  );
  const [imageFailed, setImageFailed] = useState(false);

  useFocusEffect(
    useCallback(() => {
      let isActive = true;

      // Mostrar o ícone predefinido se a fotografia demorar a carregar
      const timeout = setTimeout(() => {
        if (isActive) setAvatarUrl((current) => current ?? null);
      }, 3000);

      const loadAvatar = async () => {
        const { data, error } = await supabase.auth.getUser();

        // Sem ligação, manter a fotografia atual ou mostrar o ícone predefinido
        if (error) {
          if (isActive) setAvatarUrl((current) => current ?? null);
          return;
        }

        const url = await getProfilePhotoUrl(data.user?.user_metadata?.avatar_path);

        if (isActive) {
          setImageFailed(false);
          setAvatarUrl(url);
        }
      };

      void loadAvatar();

      return () => {
        isActive = false;
        clearTimeout(timeout);
      };
    }, []),
  );

  // Enquanto carrega, não mostrar o ícone predefinido
  if (avatarUrl === undefined) {
    return <View style={{ width: size, height: size }} />;
  }

  if (!avatarUrl || imageFailed) {
    return <Ionicons name="person-circle" size={size} color="#5886D2" />;
  }

  return (
    <Image
      source={{ uri: avatarUrl }}
      style={{ width: size, height: size, borderRadius: size / 2 }}
      onError={() => setImageFailed(true)}
    />
  );
}
