import React from "react";
import { Text, View } from "react-native";
import { mockDashboardData } from "../../../constants/mockEmpty";
import RecentTransactionsList from "./RecentTransactionsList";
import ViewAllButton from "./ViewAllButton";

const RecentTransactions = () => {
  return (
    <View className="dashboard-section-container">
      <View className="my-accounts-header-row mb-2">
        <Text className="dashboard-section-header">Recent Transactions</Text>
        <ViewAllButton href="/(tabs)/Accounts" />
      </View>
      <RecentTransactionsList transactions={mockDashboardData.actual_transactions} />
    </View>
  );
};

export default RecentTransactions;
