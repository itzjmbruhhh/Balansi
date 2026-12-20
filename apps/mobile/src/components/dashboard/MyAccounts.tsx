import { ScrollView, View, Text } from "react-native";
import ViewAllButton from "./ViewAllButton";
import AccountCard from "../accounts/AccountCard";

type DashboardAccount = {
  id: string;
  name: string;
  balance_minor: number;
};

const MyAccounts = ({ accounts }: { accounts: readonly DashboardAccount[] }) => {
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
        {accounts.map((account) => (
          <AccountCard key={account.id} account={account} />
        ))}
      </ScrollView>
    </View>
  );
};

export default MyAccounts;
