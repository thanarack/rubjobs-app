/**
 * Below are the colors that are used in the app. The colors are defined in the light and dark mode.
 * There are many other ways to style your app. For example, [Nativewind](https://www.nativewind.dev/), [Tamagui](https://tamagui.dev/), [unistyles](https://reactnativeunistyles.vercel.app), etc.
 */

const tintColorLight = "#1967d2";
const tintColorDark = "#fff";

export const Colors = {
  light: {
    text: "#25374d",
    secondaryText: "#5f729d",
    background: "#fff",
    backgroundButton: "#1967d2",
    backgroundButtonText: "#fff",
    tint: tintColorLight,
    icon: "#212121",
    tabIconDefault: "#212121",
    tabIconSelected: tintColorLight,
    backgroundBackIcon: "#e8f0fb",
    borderColor: "#e8f0fb",
  },
  dark: {
    text: "#ECEDEE",
    secondaryText: "#546e7a",
    background: "#151718",
    backgroundButton: "#1967d2",
    backgroundButtonText: "#fff",
    tint: tintColorDark,
    icon: "#9BA1A6",
    tabIconDefault: "#9BA1A6",
    tabIconSelected: tintColorDark,
    backgroundBackIcon: "#e8eaf6",
    borderColor: "#ECEDEE",
  },
};
