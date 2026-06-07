import { Home } from '@/screens/Home'
import { createStackNavigator } from '@react-navigation/stack'

export type PrivateStackParamList = {
  Home: undefined
}

const { Navigator, Screen } = createStackNavigator<PrivateStackParamList>()

export const PrivateRoutes = () => {
  return (
    <Navigator screenOptions={{ headerShown: false }}>
      <Screen name="Home" component={Home} />
    </Navigator>
  )
}
