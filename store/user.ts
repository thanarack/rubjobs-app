import AsyncStorage from "@react-native-async-storage/async-storage";
import { create } from "zustand";
import { createJSONStorage, persist } from "zustand/middleware";

export type User = {
  id?: string;
  isAuthenticated?: boolean;
  userName?: string;
  userImage?: string;
  googleId?: string;
  googleName?: string;
  googleImage?: string;
  provider: "google" | "custom";
  token?: string;
  refreshToken?: string;
};

interface UserStore {
  user: User | null;
  setUser: (user: User | null) => void;
}

const useUserStore = create<UserStore>()(
  persist((set) => ({ user: null, setUser: (user) => set({ user }) }), {
    name: "user",
    storage: createJSONStorage(() => AsyncStorage),
  })
);

export default useUserStore;
