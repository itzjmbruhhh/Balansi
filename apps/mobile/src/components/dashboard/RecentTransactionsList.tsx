import React from "react";
import { FlatList, Text, View } from "react-native";
import { useColorScheme } from "nativewind";
import clsx from "clsx";
import { icons } from "@/constants/icons";
import { formatPeso } from "../../../utils/dashboard";
import {
  formatTransactionDate,
  toTransactionListItems,
  type TransactionListSource,
} from "../../../utils/transactions";

function RecentTransactionRow({
  title,
  type,
  amountMinor,
  date,
}: {
  title: string;
  type: "income" | "expense";
  amountMinor: number;
  date: string;
}) {
  const isIncome = type === "income";

  return (
    <View className="recent-transaction-row">
      <View
        className={`recent-transaction-icon ${isIncome ? "recent-transaction-icon-income" : "recent-transaction-icon-expense"}`}
      >
        <Text className="recent-transaction-icon-label">₱</Text>
      </View>
      <View className="recent-transaction-copy">
        <Text className="recent-transaction-title" numberOfLines={2}>
          {title}
        </Text>
        <Text className="recent-transaction-date">
          {formatTransactionDate(date)}
        </Text>
      </View>
      <Text className={`recent-transaction-amount ${isIncome ? "recent-transaction-amount-income" : "recent-transaction-amount-expense"}`}>
        {isIncome ? "+ " : "− "}{formatPeso(amountMinor)}
      </Text>
    </View>
  );
}

export default function RecentTransactionsList({
  transactions,
}: {
  transactions: readonly TransactionListSource[];
}) {
  const listItems = toTransactionListItems(transactions);
  const isEmpty = listItems.length === 0;
  const { colorScheme } = useColorScheme();
  const iconColor = colorScheme === "dark" ? "#c8aedf" : "#5a2b82";
  const ReceiptIcon = icons.receiptOutlined;

  return (
    <View
      className={clsx(
        "recent-transactions-list",
        isEmpty && "recent-transactions-list-empty",
      )}
    >
      <FlatList
        data={listItems}
        keyExtractor={(item) => item.id}
        scrollEnabled={false}
        ListEmptyComponent={
          <View className="recent-transactions-empty-state">
            <View className="recent-transactions-empty-icon-wrap">
              <ReceiptIcon
                width={30}
                height={30}
                color={iconColor}
                accessible={false}
              />
            </View>
            <Text className="recent-transactions-empty-title">
              No transactions yet
            </Text>
            <Text className="recent-transactions-empty-description">
              Add your first income or expense to start tracking your money.
            </Text>
          </View>
        }
        renderItem={({ item }) =>
          item.kind === "month" ? (
            <Text className="recent-transactions-month-header">{item.label}</Text>
          ) : (
            <RecentTransactionRow
              title={item.title}
              type={item.type}
              amountMinor={item.amountMinor}
              date={item.date}
            />
          )
        }
      />
    </View>
  );
}
