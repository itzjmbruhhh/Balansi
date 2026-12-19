import { ScrollView, View, Text } from "react-native";
import ViewAllButton from "./ViewAllButton";
import AccountCard from "../accounts/AccountCard";

const MyAccounts = () => {
  return (
    <View className="dashboard-section-container">
      <View className="my-accounts-header-row mb-2">
        <Text className="dashboard-section-header">My Accounts</Text>
        <ViewAllButton href="/(tabs)/Accounts" />
      </View>
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerClassName="flex-row gap-4"
      >
        <AccountCard />
        <AccountCard />
      </ScrollView>
    </View>
  );
};

export default MyAccounts;
