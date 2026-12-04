import { Text, View } from "react-native";
import ScreenContainer from "../../components/layout/ScreenContainer";
import SummaryCard from "../../components/dashboard/SummaryCard";
import { getTimeGreeting } from "@/utils/greeting";
import { formatDate } from "@/utils/date";
import { getDashboardSummary } from "@/utils/dashboard";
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

export default function Index() {
  const router = useRouter();
  const { text: greeting, icon: GreetingIcon } = getTimeGreeting();
  const CalendarIcon = icons.calendarOutlined;
  const summaryCardProps = {
    totalOwnedMinor,
    monthlyIncomeMinor,
    monthlyExpensesMinor,
    onPressAccounts: () => router.navigate("/(tabs)/Accounts"),
  };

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

      <SummaryCard {...summaryCardProps} />
    </ScreenContainer>
  );
}
