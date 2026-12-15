import { Pressable, Text } from "react-native";
import { useRouter, type Href } from "expo-router";
import { useNativeVariable } from "react-native-css/native";
import Svg, { Path } from "react-native-svg";

type ViewAllButtonProps = {
  href: Href;
};

export default function ViewAllButton({ href }: ViewAllButtonProps) {
  const router = useRouter();
  const arrowColor = useNativeVariable("--color-muted-foreground");

  return (
    <Pressable
      accessibilityRole="button"
      accessibilityHint="Opens the destination page."
      className="dashboard-view-all-button"
      onPress={() => router.navigate(href)}
    >
      <Text className="dashboard-view-all-label">View All</Text>
      <Svg width={12} height={12} viewBox="0 0 24 24" accessible={false}>
        <Path
          d="M6.48999 20.13L8.25999 21.9L18.16 12L8.25999 2.09998L6.48999 3.86998L14.62 12L6.48999 20.13V20.13Z"
          fill={arrowColor}
        />
      </Svg>
    </Pressable>
  );
}
