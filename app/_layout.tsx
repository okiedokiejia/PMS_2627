
import { useEffect, useRef } from "react";
import { Stack, router } from "expo-router";
import { StatusBar } from "expo-status-bar";
import * as Linking from "expo-linking";
import { supabase } from "../lib/supabase";

export default function RootLayout() {
  const handledUrls = useRef(new Set<string>());

  useEffect(() => {
    const handleDeepLink = async (url: string) => {
      if (handledUrls.current.has(url)) {
        return;
      }

      handledUrls.current.add(url);

      // Preparar os parâmetros do link
      const normalizedUrl = url.includes("#")
        ? url.replace("#", url.includes("?") ? "&" : "?")
        : url;

      const parsedUrl = Linking.parse(normalizedUrl);
      const params = parsedUrl.queryParams;

      try {
        // Caso 1: PKCE
        const code = params?.code;

        if (typeof code === "string") {
          const { error } =
            await supabase.auth.exchangeCodeForSession(code);

          if (error) {
            console.error("Erro ao validar o código:", error.message);
            return;
          }
        }
        // Caso 2: Access token e refresh token
        else {
          const accessToken = params?.access_token;
          const refreshToken = params?.refresh_token;

          if (
            typeof accessToken !== "string" ||
            typeof refreshToken !== "string"
          ) {
            console.error("O link não contém os tokens necessários.");
            return;
          }

          const { error } = await supabase.auth.setSession({
            access_token: accessToken,
            refresh_token: refreshToken,
          });

          if (error) {
            console.error("Erro ao criar sessão:", error.message);
            return;
          }
        }

        // Confirmar que existe uma sessão
        const { data } = await supabase.auth.getSession();

        if (data.session) {
          router.replace("/reset-password");
        }
      } catch (error) {
        console.error("Erro ao processar o link:", error);
      }
    };

    const subscription = Linking.addEventListener("url", ({ url }) => {
      void handleDeepLink(url);
    });

    Linking.getInitialURL().then((url) => {
      if (url) {
        void handleDeepLink(url);
      }
    });

    return () => {
      subscription.remove();
    };
  }, []);

  return (
    <>
      <Stack screenOptions={{ headerShown: false }} />
      <StatusBar style="auto" />
    </>
  );
}
