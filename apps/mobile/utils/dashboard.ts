type DashboardAccount = {
  balance_minor: number;
};

type DashboardTransaction = {
  type: "income" | "expense";
  amount_minor: number;
  transaction_date: string;
};

export function formatPeso(amountMinor: number) {
  return `₱${(amountMinor / 100).toLocaleString("en-PH", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  })}`;
}

export function getDashboardSummary(
  accounts: readonly DashboardAccount[],
  transactions: readonly DashboardTransaction[],
  selectedMonth: string,
) {
  const monthlyTotals = transactions.reduce(
    (totals, transaction) => {
      const transactionMonth = transaction.transaction_date.slice(0, 7);
      const summaryMonth = selectedMonth.slice(0, 7);

      if (transactionMonth !== summaryMonth) {
        return totals;
      }

      if (transaction.type === "income") {
        totals.income += transaction.amount_minor;
      } else {
        totals.expenses += transaction.amount_minor;
      }

      return totals;
    },
    { income: 0, expenses: 0 },
  );

  return {
    totalOwnedMinor: accounts.reduce(
      (total, account) => total + account.balance_minor,
      0,
    ),
    monthlyIncomeMinor: monthlyTotals.income,
    monthlyExpensesMinor: monthlyTotals.expenses,
  };
}
