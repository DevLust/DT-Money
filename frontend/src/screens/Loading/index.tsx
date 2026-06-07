import { colors } from '@/shared/colors'
import { MaterialIcons } from '@expo/vector-icons'
import { ActivityIndicator, Text, View } from 'react-native'

export const Loading = () => {
  return (
    <View className="flex-1 bg-background-primary items-center justify-center">
      <View className="flex-row items-center mb-8">
        <MaterialIcons
          name="attach-money"
          size={40}
          color={colors['accent-brand-light']}
        />
        <Text className="text-white text-3xl font-bold">DT Money</Text>
      </View>

      <ActivityIndicator size="large" color={colors['accent-brand-light']} />
    </View>
  )
}
