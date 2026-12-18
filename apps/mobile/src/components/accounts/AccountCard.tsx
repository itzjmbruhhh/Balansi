import { View, Text } from 'react-native'

const AccountCard = () => {
  return (
    <View className="account-card">
      <View className="account-card-row">
        <Text>Icon</Text>
        <Text className="account-card-title">Savings</Text>
      </View>
      <View className="account-card-row">
        <Text className="account-card-amount">P 73,000.20</Text>
      </View>
    </View>
  )
}

export default AccountCard