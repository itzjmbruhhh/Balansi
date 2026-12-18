import { View, Text } from "react-native";
import ViewAllButton from "./ViewAllButton";
import AccountCard from "../accounts/AccountCard";

const MyAccounts = () => {
  return (
    <View className="dashboard-section-container">
      <View className="my-accounts-header-row">
        <Text className="dashboard-section-header">My Accounts</Text>
        <ViewAllButton href="/(tabs)/Accounts" />
      </View>
      <AccountCard />
    </View>
  );
};

export default MyAccounts;
