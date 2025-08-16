import styled from "@emotion/native";
import { ViewProps } from "react-native";

const ContainerComponent = styled.View(({ theme }) => ({
  flexDirection: "column",
  justifyContent: "center",
  alignItems: "center",
  paddingHorizontal: 32,
  width: "100%",
}));

const ContainerFullWidthMiddle = styled.View(({ theme }) => ({
  width: "100%",
  height: "100%",
  justifyContent: "center",
  alignItems: "center",
  flexDirection: "column",
  paddingHorizontal: 32,
}));

const ContainerCommon: React.FC<ViewProps> = ({ children, ...props }) => {
  return <ContainerComponent {...props}>{children}</ContainerComponent>;
};

const ContainerFullWidthMiddleCommon: React.FC<ViewProps> = ({
  children,
  ...props
}) => {
  return (
    <ContainerFullWidthMiddle {...props}>{children}</ContainerFullWidthMiddle>
  );
};

export { ContainerCommon, ContainerFullWidthMiddleCommon };

