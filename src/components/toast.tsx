import { useEffect, useRef, useState } from "react";
import { Animated, Text, View, StyleSheet } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { Ionicons } from "@react-native-vector-icons/ionicons";
import { subscribeToToast, type ToastMessage } from "../lib/toast";

const ICONS = {
  success: "checkmark-circle",
  error: "close-circle",
  info: "information-circle",
} as const;

// Cores iguais às do CustomAlert
const COLORS = {
  success: "#4CAF50",
  error: "#C0533A",
  info: "#5886D2",
};

const BACKGROUNDS = {
  success: "#E8F5E9",
  error: "#FCEAEA",
  info: "#E8F0FC",
};

export default function Toast() {
  const insets = useSafeAreaInsets();
  const [toast, setToast] = useState<ToastMessage | null>(null);
  const opacity = useRef(new Animated.Value(0)).current;
  const translateY = useRef(new Animated.Value(20)).current;
  const hideTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    const unsubscribe = subscribeToToast((newToast) => {
      if (hideTimer.current) {
        clearTimeout(hideTimer.current);
      }

      setToast(newToast);

      translateY.setValue(20);
      Animated.parallel([
        Animated.timing(opacity, {
          toValue: 1,
          duration: 250,
          useNativeDriver: true,
        }),
        Animated.timing(translateY, {
          toValue: 0,
          duration: 250,
          useNativeDriver: true,
        }),
      ]).start();

      // Esconder o aviso
      hideTimer.current = setTimeout(() => {
        Animated.timing(opacity, {
          toValue: 0,
          duration: 250,
          useNativeDriver: true,
        }).start(() => setToast(null));
      }, newToast.duration);
    });

    return () => {
      unsubscribe();

      if (hideTimer.current) {
        clearTimeout(hideTimer.current);
      }
    };
  }, [opacity, translateY]);

  if (!toast) {
    return null;
  }

  return (
    <Animated.View
      pointerEvents="none"
      accessibilityRole="alert"
      accessibilityLiveRegion="polite"
      style={[
        styles.container,
        { bottom: insets.bottom + 24, opacity, transform: [{ translateY }] },
      ]}
    >
      <View
        style={[
          styles.iconCircle,
          { backgroundColor: BACKGROUNDS[toast.type] },
        ]}
      >
        <Ionicons name={ICONS[toast.type]} size={22} color={COLORS[toast.type]} />
      </View>

      <View style={styles.textContainer}>
        <Text style={styles.title}>{toast.title}</Text>
        {toast.message ? (
          <Text style={styles.message}>{toast.message}</Text>
        ) : null}
      </View>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  container: {
    position: "absolute",
    left: 20,
    right: 20,
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
    backgroundColor: "#FFFFFF",
    borderRadius: 18,
    paddingVertical: 14,
    paddingHorizontal: 16,
    shadowColor: "#000000",
    shadowOpacity: 0.15,
    shadowRadius: 10,
    shadowOffset: { width: 0, height: 4 },
    elevation: 6,
  },

  iconCircle: {
    width: 38,
    height: 38,
    borderRadius: 19,
    justifyContent: "center",
    alignItems: "center",
  },

  textContainer: {
    flex: 1,
  },

  title: {
    fontSize: 15,
    fontWeight: "bold",
    color: "#333333",
  },

  message: {
    fontSize: 13,
    color: "#666666",
    lineHeight: 19,
    marginTop: 2,
  },
});
