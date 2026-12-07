import ScreenContainer from "../../components/layout/ScreenContainer";
import DashboardHeader from "../../components/dashboard/DashboardHeader";
import SummaryCard from "../../components/dashboard/SummaryCard";
import { getTimeGreeting } from "@/utils/greeting";
import { getDashboardSummary } from "@/utils/dashboard";
import { icons } from "@/constants/icons";
import { mockDashboardData } from "@/constants/mock";
import { useRouter } from "expo-router";
import ExploreList from "@/src/components/dashboard/ExploreList";
import MyAccounts from "@/src/components/dashboard/MyAccounts";

const selectedMonth = new Date(`${mockDashboardData.selected_month}T00:00:00`);
const { totalOwnedMinor, monthlyIncomeMinor, monthlyExpensesMinor } =
  getDashboardSummary(
    mockDashboardData.accounts,
    mockDashboardData.actual_transactions,
    mockDashboardData.selected_month,
  );

export default function Index() {
  const router = useRouter();
  const { text: greeting, icon: greetingIcon } = getTimeGreeting();
  const headerProps = { greeting, greetingIcon, selectedMonth };
  const summaryCardProps = {
    totalOwnedMinor,
    monthlyIncomeMinor,
    monthlyExpensesMinor,
    onPressAccounts: () => router.navigate("/(tabs)/Accounts"),
  };

  return (
    <ScreenContainer className="bg-background">
      <DashboardHeader {...headerProps} />
      <SummaryCard {...summaryCardProps} />
      <ExploreList />
      <MyAccounts />
    </ScreenContainer>
  );
}
