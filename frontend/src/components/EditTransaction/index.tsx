import { AppButton } from '@/components/AppButton'
import { ErrorMessage } from '@/components/ErrorMessage'
import { SelectCategoryModal } from '@/components/SelectCategoryModal'
import { TransactionTypeSelector } from '@/components/TransactionTypeSelector'
import { transactionSchema } from '@/components/NewTransaction/schema'
import { useBottomSheetContext } from '@/context/bottom-sheet.context'
import { useSnackbarContext } from '@/context/snackbar.context'
import { useTransactionContext } from '@/context/transaction.context'
import { colors } from '@/shared/colors'
import { useErrorHandler } from '@/shared/hooks/useErrorHandler'
import { UpdateTransactionRequest } from '@/shared/interfaces/http/update-transaction-request'
import { Transaction } from '@/shared/interfaces/transaction'
import { MaterialIcons } from '@expo/vector-icons'
import { FC, useState } from 'react'
import { Text, TextInput, TouchableOpacity, View } from 'react-native'
import CurrencyInput from 'react-native-currency-input'
import * as yup from 'yup'

type FormErrors = Record<keyof UpdateTransactionRequest, string>

interface Props {
  transaction: Transaction
}

export const EditTransaction: FC<Props> = ({ transaction: initial }) => {
  const { closeBottomSheet } = useBottomSheetContext()
  const { updateTransaction } = useTransactionContext()
  const { notify } = useSnackbarContext()
  const { errorHandler } = useErrorHandler()

  const [transaction, setTransaction] = useState<UpdateTransactionRequest>({
    id: initial.id,
    description: initial.description,
    typeId: initial.typeId,
    categoryId: initial.categoryId,
    value: initial.value,
  })

  const [errors, setErrors] = useState<FormErrors>({} as FormErrors)
  const [isLoading, setIsLoading] = useState(false)

  const updateField = (
    key: keyof UpdateTransactionRequest,
    value: string | number,
  ) => {
    setTransaction((prev) => ({ ...prev, [key]: value }))
  }

  const handleUpdate = async () => {
    try {
      setIsLoading(true)
      await transactionSchema.validate(transaction, { abortEarly: false })
      await updateTransaction(transaction)

      notify({
        message: 'Transação atualizada com sucesso',
        messageType: 'success',
      })
      closeBottomSheet()
    } catch (error) {
      if (error instanceof yup.ValidationError) {
        const formErrors = {} as FormErrors

        error.inner.forEach((err) => {
          if (err.path) {
            formErrors[err.path as keyof UpdateTransactionRequest] = err.message
          }
        })

        setErrors(formErrors)
        return
      }

      errorHandler(error, 'Falha ao atualizar a transação')
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <View className="px-8">
      <View className="w-full flex-row items-center justify-between">
        <Text className="text-white text-xl font-bold">Editar transação</Text>
        <TouchableOpacity onPress={closeBottomSheet}>
          <MaterialIcons name="close" color={colors.gray[700]} size={20} />
        </TouchableOpacity>
      </View>

      <View className="flex-1 mt-8 mb-8">
        <TextInput
          className="text-white text-lg h-[50px] bg-background-primary my-2 rounded-md pl-4 outline-none"
          placeholder="Descrição"
          placeholderTextColor={colors.gray[700]}
          value={transaction.description}
          onChangeText={(text) => updateField('description', text)}
        />
        {errors.description && (
          <ErrorMessage>{errors.description}</ErrorMessage>
        )}

        <CurrencyInput
          className="text-white text-lg h-[50px] bg-background-primary my-2 rounded-md pl-4"
          value={transaction.value}
          prefix="R$ "
          delimiter="."
          separator=","
          precision={2}
          minValue={0}
          onChangeValue={(value) => updateField('value', value ?? 0)}
        />
        {errors.value && <ErrorMessage>{errors.value}</ErrorMessage>}

        <SelectCategoryModal
          selectedCategory={transaction.categoryId}
          onSelect={(categoryId) => updateField('categoryId', categoryId)}
        />
        {errors.categoryId && (
          <ErrorMessage>{errors.categoryId}</ErrorMessage>
        )}

        <TransactionTypeSelector
          typeId={transaction.typeId}
          setTransactionType={(typeId) => updateField('typeId', typeId)}
        />
        {errors.typeId && <ErrorMessage>{errors.typeId}</ErrorMessage>}

        <View className="mt-8">
          <AppButton onPress={handleUpdate} isLoading={isLoading}>
            Atualizar
          </AppButton>
        </View>
      </View>
    </View>
  )
}
