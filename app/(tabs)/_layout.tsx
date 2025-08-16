import { Tabs } from "expo-router";
import React from "react";

import { HapticTab } from "@/components/HapticTab";
import TabbarButton from "@/components/tab/TabbarButton";
import TabBarLabel from "@/components/tab/TabBarLabel";
import { IconSymbol } from "@/components/ui/IconSymbol";
import TabBarBackground from "@/components/ui/TabBarBackground";
import { Colors } from "@/constants/Colors";
import { useColorScheme } from "@/hooks/useColorScheme";
import { Platform } from "react-native";

export default function TabsLayout() {
  const colorScheme = useColorScheme();

  return (
    <Tabs
      initialRouteName="home"
      screenOptions={{
        tabBarActiveTintColor: Colors[colorScheme ?? "light"].tint,
        tabBarInactiveTintColor: Colors[colorScheme ?? "light"].tabIconDefault,
        headerShown: false,
        tabBarButton: HapticTab,
        tabBarBackground: TabBarBackground,
        tabBarStyle: {
          height: 94,
          position: Platform.select({
            ios: "absolute",
            default: "relative",
          }),
        },
        tabBarActiveBackgroundColor: "transparent",
        tabBarIconStyle: {
          width: 28,
          height: 28,
        },
        animation: "shift",
        sceneStyle: {
          backgroundColor: Colors[colorScheme ?? "light"].background,
        },
      }}
    >
      <Tabs.Screen
        name="home"
        options={{
          title: "หน้าแรก",
          tabBarIcon: ({ color }) => (
            <IconSymbol size={22} name="home" color={color} />
          ),
          tabBarButton: TabbarButton,
          tabBarLabel: TabBarLabel,
        }}
      />
      <Tabs.Screen
        name="search"
        options={{
          title: "ค้นหา",
          tabBarIcon: ({ color }) => (
            <IconSymbol size={22} name="search1" color={color} />
          ),
          tabBarButton: TabbarButton,
          tabBarLabel: TabBarLabel,
        }}
      />
      <Tabs.Screen
        name="chat"
        options={{
          title: "ข้อความ",
          tabBarIcon: ({ color }) => (
            <IconSymbol size={22} name="message1" color={color} />
          ),
          tabBarButton: TabbarButton,
          tabBarLabel: TabBarLabel,
        }}
      />
      <Tabs.Screen
        name="todo"
        options={{
          title: "ออเดอร์",
          tabBarIcon: ({ color }) => (
            <IconSymbol size={22} name="form" color={color} />
          ),
          tabBarButton: TabbarButton,
          tabBarLabel: TabBarLabel,
        }}
      />
      <Tabs.Screen
        name="profile"
        options={{
          title: "โปรไฟล์",
          tabBarIcon: ({ color }) => (
            <IconSymbol size={22} name="user" color={color} />
          ),
          tabBarButton: TabbarButton,
          tabBarLabel: TabBarLabel,
        }}
      />
    </Tabs>
  );
}
