import React from "react";
import { Text, View } from "react-native";
import RecentTransactionsList from "./RecentTransactionsList";
import type { TransactionListSource } from "../../../utils/transactions";
import ViewAllButton from "./ViewAllButton";

const RecentTransactions = ({
  transactions,
}: {
  transactions: readonly TransactionListSource[];
}) => {
  return (
    <View className="dashboard-section-container">
      <View className="my-accounts-header-row mb-2">
        <Text className="dashboard-section-header">Recent Transactions</Text>
        {transactions.length > 0 && (
          <ViewAllButton href="/(tabs)/Accounts" />
        )}
      </View>
      <RecentTransactionsList transactions={transactions} />
    </View>
  );
};

export default RecentTransactions;
