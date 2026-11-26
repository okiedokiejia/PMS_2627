import type { ComponentProps } from "react";
import { View, StyleSheet, type ColorValue } from "react-native";
import { Tabs } from "expo-router/js-tabs";
import { Ionicons } from "@react-native-vector-icons/ionicons";
import { TodayMoodProvider } from "../../context/todayMoodContext";

type TabIconProps = {
  name: ComponentProps<typeof Ionicons>["name"];
  color: ColorValue;
  focused: boolean;
};

// Ícone da barra inferior (com fundo quando o separador está ativo)
function TabIcon({ name, color, focused }: TabIconProps) {
  return (
    <View style={[styles.iconContainer, focused && styles.iconContainerActive]}>
      <Ionicons name={name} size={24} color={color} />
    </View>
  );
}

export default function TabsLayout() {
  return (
    <TodayMoodProvider>
      <Tabs
        screenOptions={{
          headerShown: false,
          tabBarActiveTintColor: "#5886D2",
          tabBarInactiveTintColor: "#333333",
          tabBarStyle: styles.tabBar,
          tabBarLabelStyle: styles.tabBarLabel,
        }}
      >
        {/* INÍCIO */}
        <Tabs.Screen
          name="home"
          options={{
            title: "Início",
            tabBarIcon: ({ color, focused }) => (
              <TabIcon name="home-outline" color={color} focused={focused} />
            ),
          }}
        />

        {/* CONVERSA */}
        <Tabs.Screen
          name="chat"
          options={{
            title: "Conversa",
            tabBarIcon: ({ color, focused }) => (
              <TabIcon
                name="chatbubbles-outline"
                color={color}
                focused={focused}
              />
            ),
          }}
        />

        {/* REGISTAR */}
        <Tabs.Screen
          name="daily-log"
          options={{
            title: "Registar",
            tabBarIcon: ({ color, focused }) => (
              <TabIcon name="create-outline" color={color} focused={focused} />
            ),
          }}
        />

        {/* EVOLUÇÃO */}
        <Tabs.Screen
          name="progress"
          options={{
            title: "Evolução",
            tabBarIcon: ({ color, focused }) => (
              <TabIcon name="trending-up" color={color} focused={focused} />
            ),
          }}
        />

        {/* RECURSOS */}
        <Tabs.Screen
          name="resources"
          options={{
            title: "Recursos",
            tabBarIcon: ({ color, focused }) => (
              <TabIcon name="book-outline" color={color} focused={focused} />
            ),
          }}
        />
      </Tabs>
    </TodayMoodProvider>
  );
}

const styles = StyleSheet.create({
  tabBar: {
    backgroundColor: "#FFFFFF",
    borderTopColor: "#E5E5E5",
    height: 85,
    paddingTop: 8,
  },

  tabBarLabel: {
    fontSize: 11,
    marginTop: 4,
  },

  iconContainer: {
    width: 44,
    height: 32,
    borderRadius: 10,
    justifyContent: "center",
    alignItems: "center",
  },

  iconContainerActive: {
    backgroundColor: "#E3EBF8",
  },
});
