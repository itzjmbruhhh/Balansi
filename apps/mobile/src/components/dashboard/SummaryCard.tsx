import { Pressable, Text, View } from "react-native";
import { formatPeso } from "@/utils/dashboard";
import { icons } from "@/constants/icons";

type SummaryCardProps = {
  totalOwnedMinor: number;
  monthlyIncomeMinor: number;
  monthlyExpensesMinor: number;
  onPressAccounts: () => void;
};

function SummaryMetric({
  label,
  amount,
  icon: MetricIcon,
  amountClassName,
  columnClassName,
}: {
  label: string;
  amount: number;
  icon: typeof icons.greenArrowUpwardFilled;
  amountClassName: string;
  columnClassName: string;
}) {
  return (
    <View className={columnClassName}>
      <Text className="summary-income-expenses-label">{label}</Text>
      <View className="summary-income-expenses-amount-row">
        <MetricIcon width={24} height={24} accessible={false} />
        <Text className={amountClassName}>{formatPeso(amount)}</Text>
      </View>
    </View>
  );
}

export default function SummaryCard({
  totalOwnedMinor,
  monthlyIncomeMinor,
  monthlyExpensesMinor,
  onPressAccounts,
}: SummaryCardProps) {
  const PiggyBankIcon = icons.piggyBankFilled;
  const ArrowForwardIcon = icons.arrowForwardFilled;

  return (
    <View className="home-summary-card">
      <View pointerEvents="none" className="home-summary-card-orb">
        <View pointerEvents="none" className="home-summary-card-orb-2" />
      </View>

      <View className="flex-row items-center mb-1">
        <View className="flex-row items-center gap-2">
          <PiggyBankIcon width={20} height={20} accessible={false} />
          <Text className="home-summary-card-title">Total Owned</Text>
        </View>
        <Pressable
          accessibilityRole="button"
          accessibilityLabel="View accounts"
          accessibilityHint="Opens the Accounts tab."
          className="home-summary-card-action"
          onPress={onPressAccounts}
        >
          <View className="translate-x-2">
            <ArrowForwardIcon width={20} height={20} accessible={false} />
          </View>
        </Pressable>
      </View>

      <View>
        <Text className="home-summary-card-value">
          {formatPeso(totalOwnedMinor)}
        </Text>
      </View>

      <View className="summary-income-expenses-container">
        <SummaryMetric
          label="Income this Month"
          amount={monthlyIncomeMinor}
          icon={icons.greenArrowUpwardFilled}
          amountClassName="summary-income-amount"
          columnClassName="summary-income-expenses-column"
        />
        <View className="summary-income-expenses-divider" />
        <SummaryMetric
          label="Expenses this Month"
          amount={monthlyExpensesMinor}
          icon={icons.redArrowDownwardFilled}
          amountClassName="summary-expense-amount"
          columnClassName="summary-income-expenses-column-end"
        />
      </View>
    </View>
  );
}
