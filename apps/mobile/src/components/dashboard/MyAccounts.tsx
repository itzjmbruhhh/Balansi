import { View, Text, Pressable } from "react-native";
import { useNativeVariable } from "react-native-css/native";
import Svg, { Path } from "react-native-svg";

type MyAccountsProps = {
  onPressAccounts: () => void;
};

const MyAccounts = ({ onPressAccounts }: MyAccountsProps) => {
  const arrowColor = useNativeVariable("--color-muted-foreground");

  return (
    <View className="dashboard-section-container">
      <View className="my-accounts-header-row">
        <Text className="dashboard-section-header">My Accounts</Text>
        <Pressable
          accessibilityRole="button"
          accessibilityLabel="View all accounts"
          accessibilityHint="Opens the Accounts tab."
          className="my-accounts-view-all"
          onPress={onPressAccounts}
        >
          <Text className="my-accounts-view-all-label">View All</Text>
          <Svg width={12} height={12} viewBox="0 0 24 24" accessible={false}>
            <Path
              d="M6.48999 20.13L8.25999 21.9L18.16 12L8.25999 2.09998L6.48999 3.86998L14.62 12L6.48999 20.13V20.13Z"
              fill={arrowColor}
            />
          </Svg>
        </Pressable>
      </View>
    </View>
  );
};

export default MyAccounts;
