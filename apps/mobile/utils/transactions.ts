export type TransactionListSource = {
  id: string;
  type: "income" | "expense";
  amount_minor: number;
  transaction_date: string;
  remarks: string | null;
};

export type TransactionListItem =
  | { kind: "date"; id: string; label: string }
  | {
      kind: "transaction";
      id: string;
      title: string;
      type: "income" | "expense";
      amountMinor: number;
      date: string;
    };

export function formatTransactionDate(date: string) {
  return new Date(`${date}T00:00:00`).toLocaleDateString("en-PH", {
    month: "short",
    day: "numeric",
  });
}

export function toTransactionListItems(
  transactions: readonly TransactionListSource[],
): TransactionListItem[] {
  const sortedTransactions = [...transactions].sort((a, b) =>
    b.transaction_date.localeCompare(a.transaction_date),
  );

  return sortedTransactions.flatMap((transaction, index): TransactionListItem[] => {
    const previousDate = sortedTransactions[index - 1]?.transaction_date;
    const row: TransactionListItem = {
      kind: "transaction",
      id: transaction.id,
      title:
        transaction.remarks ||
        (transaction.type === "income" ? "Income" : "Expense"),
      type: transaction.type,
      amountMinor: transaction.amount_minor,
      date: transaction.transaction_date,
    };

    return previousDate === transaction.transaction_date
      ? [row]
      : [
          {
            kind: "date",
            id: `date-${transaction.transaction_date}`,
            label: formatTransactionDate(transaction.transaction_date),
          },
          row,
        ];
  });
}
