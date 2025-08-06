import { Tabs } from "expo-router";

export default function TabsLayout() {
  const isAdmin = true;

  return (
    <Tabs>
      <Tabs.Screen name="index" />
      <Tabs.Protected guard={isAdmin}>
        <Tabs.Screen name="admin" />
      </Tabs.Protected>
      <Tabs.Screen name="profile" />
    </Tabs>
  );
}