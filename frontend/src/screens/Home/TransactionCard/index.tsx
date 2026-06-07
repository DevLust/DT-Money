import { AppButton } from '@/components/AppButton'
import { EditTransaction } from '@/components/EditTransaction'
import { useBottomSheetContext } from '@/context/bottom-sheet.context'
import { useSnackbarContext } from '@/context/snackbar.context'
import { useTransactionContext } from '@/context/transaction.context'
import { colors } from '@/shared/colors'
import { TransactionTypes } from '@/shared/enums/transactionTypes'
import { useErrorHandler } from '@/shared/hooks/useErrorHandler'
import { Transaction } from '@/shared/interfaces/transaction'
import { MaterialIcons } from '@expo/vector-icons'
import clsx from 'clsx'
import { format } from 'date-fns'
import { FC, useState } from 'react'
import {
  Modal,
  Pressable,
  Text,
  TouchableOpacity,
  View,
} from 'react-native'

interface Props {
  transaction: Transaction
}

export const TransactionCard: FC<Props> = ({ transaction }) => {
  const isExpense = transaction.type.id === TransactionTypes.expense
  const { openBottomSheet } = useBottomSheetContext()
  const { deleteTransaction } = useTransactionContext()
  const { notify } = useSnackbarContext()
  const { errorHandler } = useErrorHandler()

  const [optionsVisible, setOptionsVisible] = useState(false)
  const [confirmDeleteVisible, setConfirmDeleteVisible] = useState(false)
  const [isDeleting, setIsDeleting] = useState(false)

  const closeOptions = () => setOptionsVisible(false)

  const handleEdit = () => {
    closeOptions()
    openBottomSheet(<EditTransaction transaction={transaction} />, 0)
  }

  const handleDelete = async () => {
    try {
      setIsDeleting(true)
      await deleteTransaction(transaction.id)
      notify({
        message: 'Transação excluída com sucesso',
        messageType: 'success',
      })
      setConfirmDeleteVisible(false)
    } catch (error) {
      errorHandler(error, 'Falha ao excluir a transação')
    } finally {
      setIsDeleting(false)
    }
  }

  return (
    <>
      <Pressable
        onPress={() => setOptionsVisible(true)}
        className="w-[90%] self-center mb-4"
      >
        <View className="h-[140px] bg-background-tertiary rounded-6 p-6">
          <Text className="text-white text-base">{transaction.description}</Text>

          <Text
            className={clsx(
              'text-2xl font-bold mt-2',
              isExpense ? 'text-accent-red' : 'text-accent-brand-light',
            )}
          >
            {isExpense && '- '}R${' '}
            {transaction.value.toFixed(2).replace('.', ',')}
          </Text>

          <View className="flex-row w-full justify-between">
            <View className="items-center flex-row mt-3">
              <MaterialIcons
                name="label-outline"
                color={colors.gray[700]}
                size={23}
              />
              <Text className="text-gray-700 text-base ml-2">
                {transaction.category.name}
              </Text>
            </View>

            <View className="items-center flex-row mt-3">
              <MaterialIcons
                name="calendar-today"
                color={colors.gray[700]}
                size={20}
              />
              <Text className="text-gray-700 text-base ml-2">
                {format(new Date(transaction.createdAt), 'dd/MM/yyyy')}
              </Text>
            </View>
          </View>
        </View>
      </Pressable>

      <Modal visible={optionsVisible} transparent animationType="fade">
        <Pressable className="flex-1 bg-black/60 justify-end" onPress={closeOptions}>
          <View onStartShouldSetResponder={() => true}>
            <View className="bg-background-secondary rounded-t-2xl px-6 py-6">
              <Text className="text-white text-lg font-bold mb-1">
                {transaction.description}
              </Text>
              <Text className="text-gray-400 mb-6">O que deseja fazer?</Text>

              <AppButton onPress={handleEdit}>Editar</AppButton>

              <TouchableOpacity
                className="bg-accent-red h-[50px] rounded-md items-center justify-center mt-3"
                activeOpacity={0.8}
                onPress={() => {
                  closeOptions()
                  setConfirmDeleteVisible(true)
                }}
              >
                <Text className="text-white font-bold text-base">Excluir</Text>
              </TouchableOpacity>

              <TouchableOpacity className="mt-4 items-center" onPress={closeOptions}>
                <Text className="text-gray-300">Cancelar</Text>
              </TouchableOpacity>
            </View>
          </View>
        </Pressable>
      </Modal>

      <Modal visible={confirmDeleteVisible} transparent animationType="fade">
        <View className="flex-1 items-center justify-center bg-black/50 px-8">
          <View className="w-full bg-background-secondary p-6 rounded-xl">
            <Text className="text-white text-lg font-bold mb-2">
              Excluir transação
            </Text>
            <Text className="text-gray-300 mb-6">
              Tem certeza que deseja excluir esta transação? Essa ação não pode
              ser desfeita.
            </Text>

            <AppButton onPress={handleDelete} isLoading={isDeleting}>
              Excluir
            </AppButton>

            <TouchableOpacity
              className="mt-3 items-center"
              onPress={() => setConfirmDeleteVisible(false)}
            >
              <Text className="text-gray-300">Cancelar</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>
    </>
  )
}
