import { Tabs } from "expo-router";

export default function TabLayout() {
  return (
    <Tabs>
      {/* Keep your existing tabs here, e.g. index */}

      <Tabs.Screen
        name="chat"
        options={{
          title: "Support Chat",
          headerShown: false, // Hides the default title bar so your disclaimer banner sits cleanly at the top
        }}
      />
    </Tabs>
  );
}