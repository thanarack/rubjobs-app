import { BottomTabBarButtonProps } from "@react-navigation/bottom-tabs";
import { TouchableWithoutFeedback, View } from "react-native";

export default function TabbarButton(props: BottomTabBarButtonProps) {
  return (
    <TouchableWithoutFeedback
      onPress={props.onPress}
      accessibilityRole={props.accessibilityRole}
      accessibilityState={props.accessibilityState}
      accessibilityLabel={props.accessibilityLabel}
      testID={props.testID}
    >
      <View
        style={{
          flex: 1,
          justifyContent: "center",
          alignItems: "center",
        }}
      >
        {props.children}
      </View>
    </TouchableWithoutFeedback>
  );
}
