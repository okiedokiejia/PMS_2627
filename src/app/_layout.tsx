import { useEffect, useRef, useState } from "react";
import { Stack, useRouter, useSegments } from "expo-router";
import * as Linking from "expo-linking";
import type { Session } from "@supabase/supabase-js";
import { View, StyleSheet } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { supabase } from "../lib/supabase";
import Toast from "../components/toast";
import { syncProfilePhotoUser } from "../lib/profilePhoto";

export default function RootLayout() {
  const insets = useSafeAreaInsets();
  const router = useRouter();
  const segments = useSegments() as string[];

  const handledUrls = useRef(new Set<string>());
  const handlingAuthLink = useRef(false);

  const [session, setSession] = useState<Session | null>(null);
  const [authReady, setAuthReady] = useState(false);

  // Verificar e acompanhar a autenticação
  useEffect(() => {
    let mounted = true;

    const loadSession = async () => {
      const { data, error } = await supabase.auth.getSession();

      if (error) {
        console.error("Erro ao verificar sessão:", error.message);
      }

      if (mounted) {
        syncProfilePhotoUser(data.session?.user.id ?? null);
        setSession(data.session);
        setAuthReady(true);
      }
    };

    void loadSession();

    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((_event, newSession) => {
      syncProfilePhotoUser(newSession?.user.id ?? null);
      setSession(newSession);
      setAuthReady(true);
    });

    return () => {
      mounted = false;
      subscription.unsubscribe();
    };
  }, []);

  // Controlar acesso às páginas
  useEffect(() => {
    if (!authReady || handlingAuthLink.current) {
      return;
    }

    const inAuthentication = segments[0] === "(authentication)";
    const isResetPassword =
      inAuthentication && segments[1] === "reset-password";
    const isPrivacy =
      inAuthentication && segments[1] === "privacy";

    if (session) {
      if (inAuthentication && !isResetPassword && !isPrivacy) {
        router.replace("/home");
      }
    } else {
      if (!inAuthentication) {
        router.replace("/");
      }
    }
  }, [authReady, session, segments, router]);

  // Processar links recebidos por email
  useEffect(() => {
    const handleDeepLink = async (url: string | null) => {
      if (!url || handledUrls.current.has(url)) {
        return;
      }

      handledUrls.current.add(url);

      const normalizedUrl = url.includes("#")
        ? url.replace("#", url.includes("?") ? "&" : "?")
        : url;

      const parsedUrl = Linking.parse(normalizedUrl);
      const params = parsedUrl.queryParams;

      const code = params?.code;
      const accessToken = params?.access_token;
      const refreshToken = params?.refresh_token;

      const hasCode = typeof code === "string";
      const hasTokens =
        typeof accessToken === "string" && typeof refreshToken === "string";

      if (!hasCode && !hasTokens) {
        return;
      }

      const isPasswordRecovery =
        parsedUrl.path?.includes("reset-password") ||
        url.includes("/reset-password");

      handlingAuthLink.current = true;

      try {
        if (hasCode) {

          const { error } = await supabase.auth.exchangeCodeForSession(code);


          if (error) {
            console.error("Erro ao validar código:", error.message);
            return;
          }
        } else if (hasTokens) {
          const { error } = await supabase.auth.setSession({
            access_token: accessToken,
            refresh_token: refreshToken,
          });

          if (error) {
            console.error("Erro ao criar sessão:", error.message);
            return;
          }
        }

        const { data } = await supabase.auth.getSession();

        if (data.session) {
          if (isPasswordRecovery) {
            router.replace("/reset-password");
          } else {
            router.replace("/home");
          }
        }
      } catch (error) {
        console.error("Erro ao processar link:", error);
      } finally {
        handlingAuthLink.current = false;
      }
    };

    void Linking.getInitialURL().then(handleDeepLink);

    const subscription = Linking.addEventListener("url", ({ url }) => {
      void handleDeepLink(url);
    });

    return () => {
      subscription.remove();
    };
  }, [router]);

  return (
    <View style={{ flex: 1 }}>
      <Stack screenOptions={{ headerShown: false }} />

      {/* FUNDO DA BARRA DE ESTADO */}
      <View
        pointerEvents="none"
        style={[styles.statusBarBackground, { height: insets.top }]}
      />

      {/* AVISOS FLUTUANTES */}
      <Toast />
    </View>
  );
}

const styles = StyleSheet.create({
  statusBarBackground: {
    position: "absolute",
    top: 0,
    left: 0,
    right: 0,
    backgroundColor: "#FFFFFF",
  },
});
