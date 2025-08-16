/* eslint-disable @typescript-eslint/no-require-imports */
import useUserStore from "@/store/user";
import {
  GoogleSignin,
  statusCodes,
  User,
} from "@react-native-google-signin/google-signin";
import { useEffect } from "react";
import { Alert, Platform } from "react-native";

const useSignin = () => {
  const { user, setUser } = useUserStore();

  useEffect(() => {
    GoogleSignin.configure({
      webClientId: process.env.EXPO_PUBLIC_GOOGLE_CLIENT_ID as string,
      iosClientId: process.env.EXPO_PUBLIC_GOOGLE_IOS_CLIENT_ID as string,
      offlineAccess: true,
    });
  }, []);

  const onSignInGoogle = async () => {
    try {
      if (Platform.OS === "web") {
        console.log(
          "Google Sign-In not supported on web in this implementation"
        );
        return null;
      }

      await GoogleSignin.hasPlayServices({
        showPlayServicesUpdateDialog: true,
      });

      const result = await GoogleSignin.signIn();
      const { idToken, user: gUser } = result?.data as User;
      if (idToken && gUser) {
        const { token, refreshToken } = await getAppToken("google", idToken);
        setUser({
          googleId: gUser.id,
          googleName: gUser?.name ?? "",
          googleImage: gUser?.photo ?? "",
          provider: "google",
          token,
          refreshToken,
        });
        return gUser;
      }
      return null;
    } catch (e: any) {
      if (e.code === statusCodes.SIGN_IN_CANCELLED) {
        console.log("User cancelled");
        return null;
      }
      if (e.code === statusCodes.IN_PROGRESS) {
        console.log("Sign-in already in progress");
        return null;
      }
      if (e.code === statusCodes.PLAY_SERVICES_NOT_AVAILABLE) {
        console.log("Play services not available or outdated");
        return null;
      }
      console.log("onSigninGoogle error", e);
      throw e;
    }
  };

  const getAppToken = async (
    provider: "google" | "custom",
    providerToken: string
  ): Promise<{ token: string; refreshToken: string }> => {
    try {
      const url = `${process.env.EXPO_PUBLIC_APP_API}/auth/singin`;
      const axios = require("axios").default;
      const response = await axios.post(
        url,
        {
          provider,
          token: providerToken,
        },
        {
          headers: {
            Accept: "application/json",
            "Content-Type": "application/json",
          },
        }
      );
      return {
        token: response.data.token,
        refreshToken: response.data.refreshToken,
      };
    } catch (e) {
      console.log("getAppToken error", e);
      const error: any = new Error("APP_TOKEN_ERROR");
      error.code = "APP_TOKEN_ERROR";
      throw error;
    }
  };

  const onLogout = () =>
    Alert.alert("ยืนยัน", "คุณต้องการออกจากระบบหรือไม่", [
      {
        text: "ยังก่อน",
        style: "cancel",
      },
      { text: "ใช่", onPress: onLogoutConfirm, style: "destructive" },
    ]);

  const onLogoutConfirm = async () => {
    await GoogleSignin.revokeAccess().catch((e) => {
      console.log("onLogout revokeAccess error", e);
    });
    await GoogleSignin.signOut().catch((e) => {
      console.log("onLogout signOut error", e);
    });
    setUser(null);
    console.log("onLogout success");
  };

  return { onSignInGoogle, onLogout, user };
};

export default useSignin;
