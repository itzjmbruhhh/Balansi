import { View, Text } from 'react-native'
import Svg, { Path, Rect } from 'react-native-svg'
import { formatPeso } from '../../../utils/dashboard'

type AccountCardProps = {
  account: {
    name: string;
    balance_minor: number;
  };
};

const AccountCard = ({ account }: AccountCardProps) => {
  return (
    <View className="account-card">
      <View className="account-card-row">
        <Svg width={18} height={18} viewBox="0 0 24 24" fill="none">
          <Path d="M4 6.5h14a2 2 0 0 1 2 2v10H6a3 3 0 0 1-3-3v-10a2 2 0 0 1 2-2h13" stroke="white" strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round" />
          <Path d="M3 8.5h15a2 2 0 0 1 2 2v2H16a2 2 0 0 0 0 4h4" stroke="white" strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round" />
          <Rect x={15} y={11} width={5} height={4} rx={1} stroke="white" strokeWidth={1.5} />
        </Svg>
        <Text className="account-card-title">{account.name}</Text>
      </View>
      <View className="account-card-row">
        <Text className="account-card-amount">{formatPeso(account.balance_minor)}</Text>
      </View>
    </View>
  )
}

export default AccountCard
