export type TransactionListSource = {
  id: string;
  type: "income" | "expense";
  amount_minor: number;
  transaction_date: string;
  remarks: string | null;
};

export type TransactionListItem =
  | { kind: "month"; id: string; label: string }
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
    month: "long",
    day: "numeric",
    year: "numeric",
  });
}

function formatTransactionMonth(date: string) {
  return new Date(`${date}T00:00:00`).toLocaleDateString("en-PH", {
    month: "long",
    year: "numeric",
  });
}

export function toTransactionListItems(
  transactions: readonly TransactionListSource[],
): TransactionListItem[] {
  const sortedTransactions = [...transactions].sort((a, b) =>
    b.transaction_date.localeCompare(a.transaction_date),
  );

  return sortedTransactions.flatMap((transaction, index): TransactionListItem[] => {
    const previousMonth = sortedTransactions[index - 1]?.transaction_date.slice(0, 7);
    const month = transaction.transaction_date.slice(0, 7);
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

    return previousMonth === month
      ? [row]
      : [
          {
            kind: "month",
            id: `month-${month}`,
            label: formatTransactionMonth(transaction.transaction_date),
          },
          row,
        ];
  });
}
