import { Colors } from "@/constants/Colors";
import styled from "@emotion/native";
import { Image, TouchableOpacity, TouchableOpacityProps } from "react-native";

const ButtonGoogleComponent = styled.View(({ theme }: { theme?: any }) => ({
  padding: 10,
  borderRadius: 100,
  borderWidth: 2,
  borderColor: Colors[theme.dark ? "dark" : "light"].borderColor,
  flexDirection: "row",
  justifyContent: "center",
  alignItems: "center",
  width: "100%",
  gap: 10,
  // backgroundColor: Colors[theme.dark ? "dark" : "light"].backgroundButton,
}));

const TextGoogle = styled.Text(({ theme }: { theme?: any }) => ({
  fontSize: 14,
  fontFamily: "NotoSansThai",
  color: Colors[theme.dark ? "dark" : "light"].text,
}));

const IconGoogle = styled.View(({ theme }: { theme?: any }) => ({}));

const ButtonGoogleCommon: React.FC<TouchableOpacityProps> = ({
  children,
  ...props
}) => {
  // const themeColor = useColorScheme() as keyof typeof Colors;
  return (
    <TouchableOpacity {...props}>
      <ButtonGoogleComponent>
        <IconGoogle>
          <Image
            source={require("@/assets/images/g.webp")}
            style={{ width: 26, height: 26 }}
          />
        </IconGoogle>
        {/* <IconSymbol
          name="google"
          size={24}
          color={Colors[themeColor ?? "dark"].backgroundButtonText}
        /> */}
        <TextGoogle>เข้าสู่ระบบด้วย Google</TextGoogle>
      </ButtonGoogleComponent>
    </TouchableOpacity>
  );
};

export { ButtonGoogleCommon };

