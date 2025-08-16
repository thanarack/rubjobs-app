import { Colors } from "@/constants/Colors";
import { useColorScheme } from "@/hooks/useColorScheme.web";
import { useRouter } from "expo-router";
import { TouchableOpacity, View } from "react-native";
import { IconSymbol } from "./IconSymbol";

export const Header = () => {
  const router = useRouter();
  const theme = useColorScheme() as keyof typeof Colors;

  return (
    <View
      style={{
        marginTop: 8,
      }}
    >
      <TouchableOpacity onPress={() => router.back()}>
        <View
          id="back-button"
          style={{
            flexDirection: "row",
            alignItems: "center",
            justifyContent: "center",
            backgroundColor: Colors[theme].backgroundBackIcon,
            borderRadius: 100,
            padding: 10,
            marginHorizontal: 16,
            width: 40,
            height: 40,
          }}
        >
          <IconSymbol name="arrowleft" size={20} color={Colors[theme].tint} />
        </View>
      </TouchableOpacity>
    </View>
  );
};
