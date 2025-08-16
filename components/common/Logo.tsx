import styled from "@emotion/native";
import { ViewProps } from "react-native";

const LogoComponent = styled.View(({ theme }: { theme?: any }) => ({
  // backgroundColor: Colors[theme.dark ? "dark" : "light"].backgroundBackIcon,
  // padding: 16,
  justifyContent: "center",
  alignItems: "center",
  borderRadius: 10,
}));

const LogoCommon = ({
  children,
  ...props
}: { children: React.ReactNode } & ViewProps) => {
  return <LogoComponent {...props}>{children}</LogoComponent>;
};

export { LogoCommon };

