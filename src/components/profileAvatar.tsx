
import { useCallback, useState } from "react";
import { Image, View, Text, StyleSheet } from "react-native";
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

export default function ProfileAvatar({ size = 28 }: ProfileAvatarProps) {
  const [avatarUrl, setAvatarUrl] = useState<string | null | undefined>(
    getLastProfilePhotoUrl,
  );
  const [imageFailed, setImageFailed] = useState(false);

  useFocusEffect(
    useCallback(() => {
      let isActive = true;

      const timeout = setTimeout(() => {
        if (isActive) setAvatarUrl((current) => current ?? null);
      }, 3000);

      const loadAvatar = async () => {
        const { data, error } = await supabase.auth.getUser();

        if (error) {
          if (isActive) setAvatarUrl((current) => current ?? null);
          return;
        }

        const url = await getProfilePhotoUrl(
          data.user?.user_metadata?.avatar_path
        );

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

  const avatar = 
    avatarUrl === undefined ? (
      <View style={{ width: size, height: size }} />
    ) : !avatarUrl || imageFailed ? (
      <Ionicons name="person-circle" size={size} color="#5886D2" />
    ) : (
      <Image
        source={{ uri: avatarUrl }}
        style={{
          width: size*0.85,
          height: size*0.85,
          borderRadius: size / 2,
        }}
        onError={() => setImageFailed(true)}
      />
    );

  return (
    <View style={styles.profileButton}>
      {avatar}
      <Text style={styles.profileText}>Perfil</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  profileButton: {
    flexDirection: "row",
    alignItems: "center",
    gap: 5,
    paddingHorizontal: 5,
    paddingVertical: 4,
    borderRadius: 30,
    borderWidth: 1,
    borderColor: "#5886D2",
    backgroundColor: "#FFFFFF",
  },
  profileText: {
    fontSize: 14,
    fontWeight: "600",
    paddingLeft: 0,
    paddingRight: 7,
    color: "#5886D2",
  },
});