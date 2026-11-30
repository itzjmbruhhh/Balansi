import { Pressable, Text, View } from "react-native";
import ScreenContainer from "../../components/layout/ScreenContainer";
import { getTimeGreeting } from "@/utils/greeting";
import { formatDate } from "@/utils/date";
import { icons } from "@/constants/icons";
import { useRouter } from "expo-router";

const DISPLAYED_MONTH = new Date(2026, 10, 1);

export default function Index() {
  const router = useRouter();
  const { text: greeting, icon: GreetingIcon } = getTimeGreeting();
  const CalendarIcon = icons.calendarOutlined;
  const PiggyBankIcon = icons.piggyBankFilled;
  const ArrowForwardIcon = icons.arrowForwardFilled;
  const GreenArrowUpwardIcon = icons.greenArrowUpwardFilled;
  const RedArrowDownwardIcon = icons.redArrowDownwardFilled;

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
              {formatDate("monthYear", DISPLAYED_MONTH)}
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
          <Text className="home-summary-card-value">$ 1,234.56</Text>
        </View>

        {/* Summary Income and Expenses */}
        <View className="summary-income-expenses-container">
          <View className="summary-income-expenses-column">
            <Text className="summary-income-expenses-label">
              Income this Month
            </Text>
            <View className="summary-income-expenses-amount-row">
              <GreenArrowUpwardIcon width={24} height={24} accessible={false} />
              <Text className="summary-income-amount">$ 1,234.56</Text>
            </View>
          </View>
          <View className="summary-income-expenses-divider" />
          <View className="summary-income-expenses-column-end">
            <Text className="summary-income-expenses-label">
              Expenses this Month
            </Text>
            <View className="summary-income-expenses-amount-row">
              <RedArrowDownwardIcon width={24} height={24} accessible={false} />
              <Text className="summary-expense-amount">$ 1,234.56</Text>
            </View>
          </View>
        </View>
      </View>
      {/* Summary Card End */}
    </ScreenContainer>
  );
}
