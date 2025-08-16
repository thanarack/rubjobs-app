import AsyncStorage from "@react-native-async-storage/async-storage";
import { create } from "zustand";
import { createJSONStorage, persist } from "zustand/middleware";

type Language = "th" | "en";
type Theme = "light" | "dark";

interface AppConfigStore {
  isFirstTime: boolean;
  language: Language;
  theme: Theme;
  setLanguage: (language: Language) => void;
  setTheme: (theme: Theme) => void;
}

const useAppConfigStore = create<AppConfigStore>()(
  persist(
    (set) => ({
      isFirstTime: true,
      language: "en",
      theme: "light",
      setLanguage: (language: Language) => set({ language }),
      setTheme: (theme: Theme) => set({ theme }),
    }),
    {
      name: "app-config",
      storage: createJSONStorage(() => AsyncStorage),
    }
  )
);

export default useAppConfigStore;
