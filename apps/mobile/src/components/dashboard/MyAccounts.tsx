import { Pressable, ScrollView, View, Text } from "react-native";
import { useRouter } from "expo-router";
import { useColorScheme } from "nativewind";
import { icons } from "@/constants/icons";
import ViewAllButton from "./ViewAllButton";
import AccountCard from "../accounts/AccountCard";

type DashboardAccount = {
  id: string;
  name: string;
  balance_minor: number;
};

const MyAccounts = ({ accounts }: { accounts: readonly DashboardAccount[] }) => {
  const router = useRouter();
  const { colorScheme } = useColorScheme();
  const iconColor = colorScheme === "dark" ? "#c8aedf" : "#5a2b82";
  const isEmpty = accounts.length === 0;
  const WalletIcon = icons.walletOutlined;
  const ArrowForwardIcon = icons.arrowForwardFilled;

  return (
    <View className="dashboard-section-container">
      <View className="my-accounts-header-row mb-2">
        <Text className="dashboard-section-header">My Accounts</Text>
        {!isEmpty && <ViewAllButton href="/(tabs)/Accounts" />}
      </View>
      {isEmpty ? (
        <Pressable
          accessibilityRole="button"
          accessibilityLabel="Add your first account"
          accessibilityHint="Opens the Accounts tab."
          className="account-empty-state active:opacity-70"
          onPress={() => router.navigate("/(tabs)/Accounts")}
        >
          <View className="account-empty-icon-wrap">
            <WalletIcon width={30} height={30} accessible={false} color={iconColor} />
          </View>
          <View className="account-empty-copy">
            <Text className="account-empty-title">Add your first account</Text>
            <Text className="account-empty-description">
              Keep track of your savings, emergency fund etc.
            </Text>
          </View>
          <ArrowForwardIcon
            width={18}
            height={18}
            color={iconColor}
            accessible={false}
          />
        </Pressable>
      ) : (
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerClassName="flex-row gap-4"
        >
          {accounts.map((account) => (
            <AccountCard key={account.id} account={account} />
          ))}
        </ScrollView>
      )}
    </View>
  );
};

export default MyAccounts;
