import { useTransactionContext } from '@/context/transaction.context'
import { colors } from '@/shared/colors'
import { MaterialIcons } from '@expo/vector-icons'
import { useEffect, useState } from 'react'
import { Text, TextInput, TouchableOpacity, View } from 'react-native'

export const FilterInput = () => {
  const { pagination, searchText, setSearchText, fetchTransactions } =
    useTransactionContext()

  const [text, setText] = useState('')

  useEffect(() => {
    const timeout = setTimeout(() => {
      setSearchText(text)
    }, 500)

    return () => clearTimeout(timeout)
  }, [text])

  useEffect(() => {
    fetchTransactions({ page: 1 })
  }, [searchText])

  const totalRows = pagination.totalRows ?? 0

  return (
    <View className="px-6 mt-6 mb-4">
      <View className="flex-row items-center justify-between mb-4">
        <Text className="text-gray-300 text-lg">Transações</Text>
        <Text className="text-gray-500">
          {totalRows} {totalRows === 1 ? 'item' : 'itens'}
        </Text>
      </View>

      <View className="flex-row items-center">
        <TextInput
          className="flex-1 text-white text-base h-[50px] bg-background-primary rounded-md px-4"
          placeholder="Buscar transação"
          placeholderTextColor={colors.gray[700]}
          value={text}
          onChangeText={setText}
        />
        <TouchableOpacity className="ml-2 h-[50px] w-[50px] bg-accent-brand rounded-md items-center justify-center">
          <MaterialIcons name="search" size={24} color={colors.white} />
        </TouchableOpacity>
      </View>
    </View>
  )
}
