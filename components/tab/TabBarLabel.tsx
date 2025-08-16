import { Colors } from "@/constants/Colors";
import { Text } from "react-native";

export default function TabBarLabel({
  focused,
  children,
}: {
  focused: boolean;
  children: React.ReactNode;
}) {
  return focused ? (
    <Text
      style={{
        fontSize: 12,
        marginTop: 4,
        color: Colors.light.tabIconSelected,
        fontFamily: "NotoSansThaiMedium",
      }}
    >
      {children}
    </Text>
  ) : (
    <Text
      style={{
        fontSize: 12,
        marginTop: 4,
        fontFamily: "NotoSansThaiMedium",
      }}
    >
      {children}
    </Text>
  );
}
