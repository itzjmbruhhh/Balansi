import { Pressable, Text, View } from "react-native";
import ScreenContainer from "../../components/layout/ScreenContainer";
import { getTimeGreeting } from "@/utils/greeting";
import { formatDate } from "@/utils/date";
import { formatPeso, getDashboardSummary } from "@/utils/dashboard";
import { icons } from "@/constants/icons";
import { mockDashboardData } from "@/constants/mock";
import { useRouter } from "expo-router";

const selectedMonth = new Date(`${mockDashboardData.selected_month}T00:00:00`);
const { totalOwnedMinor, monthlyIncomeMinor, monthlyExpensesMinor } =
  getDashboardSummary(
    mockDashboardData.accounts,
    mockDashboardData.actual_transactions,
    mockDashboardData.selected_month,
  );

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

export default function Index() {
  const router = useRouter();
  const { text: greeting, icon: GreetingIcon } = getTimeGreeting();
  const CalendarIcon = icons.calendarOutlined;
  const PiggyBankIcon = icons.piggyBankFilled;
  const ArrowForwardIcon = icons.arrowForwardFilled;

  return (
    <ScreenContainer className="bg-background">
      {/* Header */}
      <View className="home-header">
        <View className="home-greeting-container">
          <View className="flex-row items-center gap-2">
            <GreetingIcon width={18} height={18} accessible={false} />
            <Text className="home-header-greeting">{greeting}</Text>
          </View>
          <View className="flex-row items-center gap-2">
            <CalendarIcon
              width={18}
              height={18}
              accessible={false}
              color={"#9b6fd4"}
            />
            <Text className="home-header-greeting">
              {formatDate("monthYear", selectedMonth)}
            </Text>
          </View>
        </View>
        <View>
          <Text className="home-header-title">Dashboard</Text>
        </View>
      </View>
      {/* Header End */}

      {/* Summary Card */}
      <View className="home-summary-card">
        {/* Summary Orb */}
        <View pointerEvents="none" className="home-summary-card-orb">
          <View pointerEvents="none" className="home-summary-card-orb-2" />
        </View>

        {/* Summary Title */}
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
            onPress={() => router.navigate("/(tabs)/Accounts")}
          >
            <View className="translate-x-2">
              <ArrowForwardIcon width={20} height={20} accessible={false} />
            </View>
          </Pressable>
        </View>

        {/* Summary Value */}
        <View>
          <Text className="home-summary-card-value">
            {formatPeso(totalOwnedMinor)}
          </Text>
        </View>

        {/* Summary Income and Expenses */}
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
      {/* Summary Card End */}
    </ScreenContainer>
  );
}
