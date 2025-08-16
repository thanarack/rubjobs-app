import { ApolloProvider } from "@apollo/client";
import { ThemeProvider as EmotionThemeProvider } from "@emotion/react";
import {
  DarkTheme,
  DefaultTheme,
  ThemeProvider as RNThemeProvider,
} from "@react-navigation/native";
import { useFonts } from "expo-font";
import { Stack } from "expo-router";
import { StatusBar } from "expo-status-bar";

import { apolloClient } from "@/apollo/client";
import { useColorScheme } from "@/hooks/useColorScheme";

import "react-native-reanimated";

export default function RootLayout() {
  const colorScheme = useColorScheme();
  const [loaded] = useFonts({
    NotoSansThai: require("@/assets/fonts/NotoSansThai-Regular.ttf"),
    NotoSansThaiBold: require("@/assets/fonts/NotoSansThai-Bold.ttf"),
    NotoSansThaiMedium: require("@/assets/fonts/NotoSansThai-Medium.ttf"),
    NotoSansThaiSemiBold: require("@/assets/fonts/NotoSansThai-SemiBold.ttf"),
  });
  const theme = colorScheme === "dark" ? DarkTheme : DefaultTheme;

  if (!loaded) {
    // Async font loading only occurs in development.
    return null;
  }

  return (
    <ApolloProvider client={apolloClient}>
      <EmotionThemeProvider theme={theme}>
        <RNThemeProvider value={theme}>
          <Stack screenOptions={{ headerShown: false }}>
            <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
            <Stack.Screen name="(authen)" options={{ headerShown: false }} />
            <Stack.Screen name="+not-found" />
          </Stack>
          <StatusBar style="auto" />
        </RNThemeProvider>
      </EmotionThemeProvider>
    </ApolloProvider>
  );
}
