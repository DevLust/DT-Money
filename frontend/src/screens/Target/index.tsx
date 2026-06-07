import { AppButton } from '@/components/AppButton'
import { AppInput } from '@/components/AppInput'
import { Target } from '@/database/types'
import { useTargetDatabase } from '@/hooks/useTargetDatabase'
import { colors } from '@/shared/colors'
import { MaterialIcons } from '@expo/vector-icons'
import { useFocusEffect, useNavigation } from '@react-navigation/native'
import { useCallback, useState } from 'react'
import { useForm } from 'react-hook-form'
import {
  FlatList,
  Text,
  TouchableOpacity,
  View,
} from 'react-native'
import CurrencyInput from 'react-native-currency-input'

interface TargetForm {
  name: string
  amount: number
}

export const TargetScreen = () => {
  const navigation = useNavigation<any>()
  const { create, getAll } = useTargetDatabase()
  const [targets, setTargets] = useState<Target[]>([])
  const [amount, setAmount] = useState(0)
  const [isSaving, setIsSaving] = useState(false)

  const { control, handleSubmit, reset } = useForm<TargetForm>({
    defaultValues: { name: '', amount: 0 },
  })

  const loadTargets = useCallback(async () => {
    const data = await getAll()
    setTargets(data)
  }, [getAll])

  useFocusEffect(
    useCallback(() => {
      loadTargets()
    }, [loadTargets]),
  )

  const onSubmit = async ({ name }: TargetForm) => {
    if (!name.trim() || amount <= 0) return

    setIsSaving(true)
    await create(name.trim(), amount)
    reset()
    setAmount(0)
    await loadTargets()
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
        <Text className="text-white text-xl font-bold">Metas</Text>
        <View className="w-7" />
      </View>

      <View className="px-6 mb-4">
        <AppInput
          name="name"
          control={control}
          label="Nome da meta"
          placeholder="Ex: Viagem"
        />

        <Text className="text-gray-300 mb-2 text-base">Valor da meta</Text>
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

        <AppButton isLoading={isSaving} onPress={handleSubmit(onSubmit)}>
          Criar meta
        </AppButton>
      </View>

      <FlatList
        data={targets}
        keyExtractor={(item) => String(item.id)}
        contentContainerClassName="px-6 pb-8"
        renderItem={({ item }) => (
          <TouchableOpacity
            className="bg-background-secondary rounded-md p-4 mb-3"
            onPress={() =>
              navigation.navigate('Transaction', {
                targetId: item.id,
                targetName: item.name,
                targetAmount: item.amount,
              })
            }
          >
            <Text className="text-white text-lg font-bold">{item.name}</Text>
            <Text className="text-gray-400 mt-1">
              Meta: {formatMoney(item.amount)}
            </Text>
          </TouchableOpacity>
        )}
        ListEmptyComponent={
          <Text className="text-gray-500 text-center mt-8">
            Nenhuma meta cadastrada
          </Text>
        }
      />
    </View>
  )
}
