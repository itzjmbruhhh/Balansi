import { Text, View } from "react-native";
import { formatDate } from "@/utils/date";
import { getTimeGreeting } from "@/utils/greeting";
import { icons } from "@/constants/icons";

type DashboardHeaderProps = {
  greeting: string;
  greetingIcon: ReturnType<typeof getTimeGreeting>["icon"];
  selectedMonth: Date;
};

export default function DashboardHeader({
  greeting,
  greetingIcon: GreetingIcon,
  selectedMonth,
}: DashboardHeaderProps) {
  const CalendarIcon = icons.calendarOutlined;

  return (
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
            color="#9b6fd4"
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
  );
}
