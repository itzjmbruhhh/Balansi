import { View, Text } from 'react-native'
import Svg, { Path, Rect } from 'react-native-svg'

const AccountCard = () => {
  return (
    <View className="account-card">
      <View pointerEvents="none" className="account-card-glow account-card-glow-purple" />
      <View pointerEvents="none" className="account-card-glow account-card-glow-pink" />
      <View pointerEvents="none" className="account-card-glow account-card-glow-gold" />
      <View className="account-card-row">
        <Svg width={26} height={26} viewBox="0 0 24 24" fill="none">
          <Path d="M4 6.5h14a2 2 0 0 1 2 2v10H6a3 3 0 0 1-3-3v-10a2 2 0 0 1 2-2h13" stroke="white" strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round" />
          <Path d="M3 8.5h15a2 2 0 0 1 2 2v2H16a2 2 0 0 0 0 4h4" stroke="white" strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round" />
          <Rect x={15} y={11} width={5} height={4} rx={1} stroke="white" strokeWidth={1.5} />
        </Svg>
        <Text className="account-card-title">Savings</Text>
      </View>
      <View className="account-card-row">
        <Text className="account-card-amount">P 73,000.20</Text>
      </View>
    </View>
  )
}

export default AccountCard
