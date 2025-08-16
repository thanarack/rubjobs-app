import { BottomTabBarButtonProps } from "@react-navigation/bottom-tabs";
import { TouchableWithoutFeedback, View } from "react-native";

// export function HapticTab(props: BottomTabBarButtonProps) {
//   return (
//     <PlatformPressable
//       {...props}
//       android_ripple={undefined}
//       onPressIn={(ev) => {
//         if (process.env.EXPO_OS === "ios") {
//           // Add a soft haptic feedback when pressing down on the tabs.
//           Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
//         }
//         props.onPressIn?.(ev);
//       }}
//     />
//   );
// }

export const HapticTab = (props: BottomTabBarButtonProps) => {
  return (
    <TouchableWithoutFeedback
      onPress={props.onPress}
      accessibilityRole={props.accessibilityRole}
      accessibilityState={props.accessibilityState}
      accessibilityLabel={props.accessibilityLabel}
      testID={props.testID}
    >
      <View style={[{ flex: 1 }, props.style]}>{props.children}</View>
    </TouchableWithoutFeedback>
  );
};
