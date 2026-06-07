import { colors } from '@/shared/colors'
import { MaterialIcons } from '@expo/vector-icons'
import { Text, View } from 'react-native'

export const EmptyList = () => {
  return (
    <View className="items-center justify-center mt-16 px-8">
      <MaterialIcons name="receipt-long" size={48} color={colors.gray[600]} />
      <Text className="text-gray-500 text-base mt-4 text-center">
        Nenhuma transação encontrada
      </Text>
    </View>
  )
}
