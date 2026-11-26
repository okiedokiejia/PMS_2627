import { useCallback, useState } from "react";
import { Image } from "react-native";
import { useFocusEffect } from "expo-router";
import { Ionicons } from "@react-native-vector-icons/ionicons";
import { supabase } from "../lib/supabase";

type ProfileAvatarProps = {
  size?: number;
};

export default function ProfileAvatar({ size = 42 }: ProfileAvatarProps) {
  const [avatarUrl, setAvatarUrl] = useState<string | null>(null);

  useFocusEffect(
    useCallback(() => {
      let isActive = true;

      const loadAvatar = async () => {
        setAvatarUrl(null);

        const { data, error } = await supabase.auth.getUser();

        if (error) {
          console.error("Erro ao carregar utilizador para a fotografia:", error.message);
          return;
        }

        const avatarPath = data.user?.user_metadata?.avatar_path;

        if (!avatarPath) return;

        const { data: signedData, error: signedError } = await supabase.storage
          .from("profile-photos")
          .createSignedUrl(avatarPath, 3600);

        if (signedError) {
          console.error("Erro ao carregar fotografia:", signedError.message);
          return;
        }

        if (isActive) setAvatarUrl(signedData.signedUrl);
      };

      void loadAvatar();

      return () => {
        isActive = false;
      };
    }, []),
  );

  if (!avatarUrl) {
    return <Ionicons name="person-circle" size={size} color="#5886D2" />;
  }

  return (
    <Image
      source={{ uri: avatarUrl }}
      style={{ width: size, height: size, borderRadius: size / 2 }}
    />
  );
}
