import { Colors } from "@/constants/Colors";
import styled from "@emotion/native";
import { TextProps } from "react-native";

const TextDefault = styled.Text(
  ({ theme, color }: { theme?: any; color?: string }) => ({
    fontFamily: "NotoSansThaiMedium",
    fontSize: 14,
    fontWeight: "400",
    color: color || Colors[theme.dark ? "dark" : "light"].text,
  })
);

const TextTitle = styled.Text(
  ({ theme, color }: { theme?: any; color?: string }) => ({
    fontFamily: "NotoSansThaiSemiBold",
    fontSize: 24,
    color: color || Colors[theme.dark ? "dark" : "light"].text,
  })
);

const TextPolicy = styled.Text(
  ({ theme, color }: { theme?: any; color?: string }) => ({
    fontFamily: "NotoSansThai",
    fontSize: 13,
    color: color || Colors[theme.dark ? "dark" : "light"].secondaryText,
  })
);

const TextCommon: React.FC<{ color?: string } & TextProps> = ({
  children,
  ...props
}) => {
  return <TextDefault {...props}>{children}</TextDefault>;
};

const TextTitleCommon: React.FC<TextProps> = ({ children, ...props }) => {
  return <TextTitle {...props}>{children}</TextTitle>;
};

const TextSecondary: React.FC<TextProps> = ({ children, ...props }) => {
  return (
    <TextDefault {...props} color={Colors.light.secondaryText}>
      {children}
    </TextDefault>
  );
};

export { TextCommon, TextPolicy, TextSecondary, TextTitleCommon };

