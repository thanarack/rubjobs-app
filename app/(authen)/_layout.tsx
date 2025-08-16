import { Tabs } from "expo-router";
import React from "react";

import TabbarButton from "@/components/tab/TabbarButton";
import TabBarLabel from "@/components/tab/TabBarLabel";
import { IconSymbol } from "@/components/ui/IconSymbol";
import { Colors } from "@/constants/Colors";
import { useColorScheme } from "react-native";

export default function AuthenLayout() {
  const colorScheme = useColorScheme();

  return (
    <Tabs
      screenOptions={{
        tabBarStyle: { display: "none" },
        headerShown: false,
        animation: "shift",
        sceneStyle: {
          backgroundColor: Colors[colorScheme ?? "light"].background,
        },
      }}
      initialRouteName="login"
    >
      <Tabs.Screen
        name="login"
        options={{
          title: "login",
          tabBarIcon: ({ color }) => (
            <IconSymbol size={22} name="home" color={color} />
          ),
          tabBarButton: TabbarButton,
          tabBarLabel: TabBarLabel,
        }}
      />
    </Tabs>
  );
}
