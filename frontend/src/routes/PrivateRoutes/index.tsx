import { Home } from '@/screens/Home'
import { InProgressScreen } from '@/screens/InProgress'
import { TargetScreen } from '@/screens/Target'
import { TransactionScreen } from '@/screens/Transaction'
import { createStackNavigator } from '@react-navigation/stack'

export type PrivateStackParamList = {
  Home: undefined
  Target: undefined
  Transaction: {
    targetId: number
    targetName: string
    targetAmount: number
  }
  InProgress: {
    targetId: number
    targetName: string
    targetAmount: number
  }
}

const { Navigator, Screen } = createStackNavigator<PrivateStackParamList>()

export const PrivateRoutes = () => {
  return (
    <Navigator screenOptions={{ headerShown: false }}>
      <Screen name="Home" component={Home} />
      <Screen name="Target" component={TargetScreen} />
      <Screen name="Transaction" component={TransactionScreen} />
      <Screen name="InProgress" component={InProgressScreen} />
    </Navigator>
  )
}
