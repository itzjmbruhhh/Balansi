import { Text, View } from "react-native";
import ScreenContainer from "../../components/layout/ScreenContainer";
import { getTimeGreeting } from "@/utils/greeting";
import { formatDate } from "@/utils/date";
import { icons } from "@/constants/icons";

const DISPLAYED_MONTH = new Date(2026, 10, 1);

export default function Index() {
  const { text: greeting, icon: GreetingIcon } = getTimeGreeting();
  const CalendarIcon = icons.calendarOutlined;

  return (
    <ScreenContainer className="bg-background">
      <View className="home-header">
        <View className="home-greeting-container">
          <View className="flex-row items-center gap-2">
            <GreetingIcon width={18} height={18} accessible={false} />
            <Text className="home-header-greeting">{greeting}</Text>
          </View>
          <View className="flex-row items-center gap-2">
            <CalendarIcon width={18} height={18} accessible={false} color={"#9b6fd4"} />
            <Text className="home-header-greeting">
              {formatDate("monthYear", DISPLAYED_MONTH)}
            </Text>
          </View>
        </View>
        <View>
          <Text className="home-header-title">Dashboard</Text>
        </View>
      </View>
    </ScreenContainer>
  );
}
