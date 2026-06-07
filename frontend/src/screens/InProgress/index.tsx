import { useTransactionsDatabase } from '@/hooks/useTransactionsDatabase'
import { colors } from '@/shared/colors'
import { MaterialIcons } from '@expo/vector-icons'
import { useFocusEffect, useNavigation, useRoute } from '@react-navigation/native'
import { useCallback, useState } from 'react'
import { Text, TouchableOpacity, View } from 'react-native'

interface InProgressRouteParams {
  targetId: number
  targetName: string
  targetAmount: number
}

export const InProgressScreen = () => {
  const navigation = useNavigation<any>()
  const route = useRoute()
  const { targetId, targetName, targetAmount } =
    route.params as InProgressRouteParams

  const { getTotalByTargetId } = useTransactionsDatabase()
  const [saved, setSaved] = useState(0)

  const loadProgress = useCallback(async () => {
    const total = await getTotalByTargetId(targetId)
    setSaved(total)
  }, [getTotalByTargetId, targetId])

  useFocusEffect(
    useCallback(() => {
      loadProgress()
    }, [loadProgress]),
  )

  const progress = targetAmount > 0 ? Math.min(saved / targetAmount, 1) : 0
  const percentage = Math.round(progress * 100)

  const formatMoney = (value: number) =>
    `R$ ${value.toFixed(2).replace('.', ',')}`

  return (
    <View className="flex-1 bg-background-primary">
      <View className="flex-row items-center justify-between p-6 pt-12">
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <MaterialIcons name="arrow-back" size={28} color={colors.white} />
        </TouchableOpacity>
        <Text className="text-white text-xl font-bold">Progresso</Text>
        <View className="w-7" />
      </View>

      <View className="px-6 mt-4">
        <Text className="text-white text-2xl font-bold mb-2">{targetName}</Text>
        <Text className="text-gray-400 text-base mb-6">
          {formatMoney(saved)} de {formatMoney(targetAmount)}
        </Text>

        <View className="h-4 bg-background-secondary rounded-full overflow-hidden mb-2">
          <View
            className="h-full bg-accent-brand-light rounded-full"
            style={{ width: `${percentage}%` }}
          />
        </View>

        <Text className="text-accent-brand-light text-lg font-bold text-center">
          {percentage}% concluído
        </Text>
      </View>
    </View>
  )
}
