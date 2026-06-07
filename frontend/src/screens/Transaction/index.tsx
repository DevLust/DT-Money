import { AppButton } from '@/components/AppButton'
import { LocalTransaction } from '@/database/types'
import { useTransactionsDatabase } from '@/hooks/useTransactionsDatabase'
import { colors } from '@/shared/colors'
import { MaterialIcons } from '@expo/vector-icons'
import { useFocusEffect, useNavigation, useRoute } from '@react-navigation/native'
import { useCallback, useState } from 'react'
import {
  FlatList,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native'
import CurrencyInput from 'react-native-currency-input'

interface TransactionRouteParams {
  targetId: number
  targetName: string
  targetAmount: number
}

export const TransactionScreen = () => {
  const navigation = useNavigation<any>()
  const route = useRoute()
  const { targetId, targetName, targetAmount } =
    route.params as TransactionRouteParams

  const { create, getByTargetId } = useTransactionsDatabase()
  const [transactions, setTransactions] = useState<LocalTransaction[]>([])
  const [amount, setAmount] = useState(0)
  const [observation, setObservation] = useState('')
  const [isSaving, setIsSaving] = useState(false)

  const loadTransactions = useCallback(async () => {
    const data = await getByTargetId(targetId)
    setTransactions(data)
  }, [getByTargetId, targetId])

  useFocusEffect(
    useCallback(() => {
      loadTransactions()
    }, [loadTransactions]),
  )

  const onSubmit = async () => {
    if (amount <= 0) return

    setIsSaving(true)
    await create(targetId, amount, observation.trim() || undefined)
    setAmount(0)
    setObservation('')
    await loadTransactions()
    setIsSaving(false)
  }

  const formatMoney = (value: number) =>
    `R$ ${value.toFixed(2).replace('.', ',')}`

  return (
    <View className="flex-1 bg-background-primary">
      <View className="flex-row items-center justify-between p-6 pt-12">
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <MaterialIcons name="arrow-back" size={28} color={colors.white} />
        </TouchableOpacity>
        <Text className="text-white text-xl font-bold">{targetName}</Text>
        <TouchableOpacity
          onPress={() =>
            navigation.navigate('InProgress', {
              targetId,
              targetName,
              targetAmount,
            })
          }
        >
          <MaterialIcons name="trending-up" size={28} color={colors['accent-brand-light']} />
        </TouchableOpacity>
      </View>

      <View className="px-6 mb-4">
        <Text className="text-gray-300 mb-2 text-base">Valor</Text>
        <View className="bg-background-secondary rounded-md h-[54px] px-4 justify-center mb-4">
          <CurrencyInput
            value={amount}
            onChangeValue={(value) => setAmount(value ?? 0)}
            prefix="R$ "
            delimiter="."
            separator=","
            precision={2}
            minValue={0}
            className="text-white text-base"
          />
        </View>

        <Text className="text-gray-300 mb-2 text-base">Observação</Text>
        <TextInput
          className="bg-background-secondary rounded-md h-[54px] px-4 text-white text-base mb-4"
          placeholder="Opcional"
          placeholderTextColor={colors.gray[700]}
          value={observation}
          onChangeText={setObservation}
        />

        <AppButton isLoading={isSaving} onPress={onSubmit}>
          Adicionar movimentação
        </AppButton>
      </View>

      <FlatList
        data={transactions}
        keyExtractor={(item) => String(item.id)}
        contentContainerClassName="px-6 pb-8"
        renderItem={({ item }) => (
          <View className="bg-background-secondary rounded-md p-4 mb-3">
            <Text className="text-accent-brand-light text-lg font-bold">
              {formatMoney(item.amount)}
            </Text>
            {item.observation ? (
              <Text className="text-gray-400 mt-1">{item.observation}</Text>
            ) : null}
          </View>
        )}
        ListEmptyComponent={
          <Text className="text-gray-500 text-center mt-8">
            Nenhuma movimentação registrada
          </Text>
        }
      />
    </View>
  )
}
