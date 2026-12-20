import ScreenContainer from "../../components/layout/ScreenContainer";
import DashboardHeader from "../../components/dashboard/DashboardHeader";
import SummaryCard from "../../components/dashboard/SummaryCard";
import { getTimeGreeting } from "@/utils/greeting";
import { getDashboardSummary } from "@/utils/dashboard";
import { FlatList } from "react-native";
import { mockDashboardData } from "@/constants/mockFilled";
import { useRouter } from "expo-router";
import ExploreList from "@/src/components/dashboard/ExploreList";
import MyAccounts from "@/src/components/dashboard/MyAccounts";
import { formatDate } from "@/utils/date";
import RecentTransactions from "@/src/components/dashboard/RecentTransactions";

export default function Index() {
  const router = useRouter();
  const currentDate = new Date();
  const selectedMonthKey = formatDate("monthKey", currentDate);
  const { totalOwnedMinor, monthlyIncomeMinor, monthlyExpensesMinor } =
    getDashboardSummary(
      mockDashboardData.accounts,
      mockDashboardData.actual_transactions,
      selectedMonthKey,
    );
  const { text: greeting, icon: greetingIcon } = getTimeGreeting(currentDate);
  const headerProps = { greeting, greetingIcon, selectedMonth: currentDate };
  const onPressAccounts = () => router.navigate("/(tabs)/Accounts");
  const summaryCardProps = {
    totalOwnedMinor,
    monthlyIncomeMinor,
    monthlyExpensesMinor,
    onPressAccounts,
  };

  return (
    <ScreenContainer className="bg-background">
      <DashboardHeader {...headerProps} />
      <FlatList className="pt-4"
        showsVerticalScrollIndicator={false}
        data={[]}
        contentContainerClassName="pb-25"
        ListHeaderComponent={() => (
          <>
            <SummaryCard {...summaryCardProps} />
            <ExploreList />
            <MyAccounts accounts={mockDashboardData.accounts} />
            <RecentTransactions transactions={mockDashboardData.actual_transactions} />
          </>
        )}>
      </FlatList>
    </ScreenContainer>
  );
}
