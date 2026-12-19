import React from "react";
import { FlatList, Text, View } from "react-native";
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
    <View className="flex-row items-center gap-3 px-3 py-2.5">
      <View
        className={`h-10 w-10 items-center justify-center rounded-xl ${isIncome ? "bg-green-100" : "bg-purple-100"}`}
      >
        <Text className="text-base font-bold text-slate-700">₱</Text>
      </View>
      <View className="min-w-0 flex-1">
        <Text className="text-sm font-semibold text-slate-900" numberOfLines={1}>
          {title}
        </Text>
        <Text className="text-xs text-slate-500">
          {isIncome ? "Income" : "Expense"} · {formatTransactionDate(date)}
        </Text>
      </View>
      <Text className={`text-sm font-semibold ${isIncome ? "text-green-700" : "text-red-600"}`}>
        {formatPeso(amountMinor)}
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

  return (
    <FlatList
      data={listItems}
      keyExtractor={(item) => item.id}
      scrollEnabled={false}
      ListEmptyComponent={
        <Text className="px-3 py-4 text-sm text-slate-500">No transactions yet.</Text>
      }
      renderItem={({ item }) =>
        item.kind === "date" ? (
          <Text className="bg-slate-100 px-3 py-1.5 text-xs font-medium text-slate-500">
            {item.label}
          </Text>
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
  );
}
