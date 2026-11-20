import { useEffect, useRef } from "react";
import { Stack, useRouter } from "expo-router";
import * as Linking from "expo-linking";
import { supabase } from "../lib/supabase"; // adjust path to your supabase client

export default function RootLayout() {
  const router = useRouter();
  const handledUrls = useRef(new Set<string>());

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

      // Normal app launch or non-auth link: ignore quietly
      if (!hasCode && !hasTokens) {
        return;
      }

      try {
        if (hasCode) {
          const { error } = await supabase.auth.exchangeCodeForSession(code);
          if (error) {
            console.error("Erro ao validar o código:", error.message);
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
          router.replace("/reset-password");
        }
      } catch (error) {
        console.error("Erro ao processar o link:", error);
      }
    };

    // 1. Handle link that opened the app when closed
    Linking.getInitialURL().then(handleDeepLink);

    // 2. Handle links while the app is already running
    const subscription = Linking.addEventListener("url", ({ url }) => {
      handleDeepLink(url);
    });

    return () => {
      subscription.remove();
    };
  }, [router]);

  return <Stack screenOptions={{ headerShown: false }} />;
}