import { AppButton } from '@/components/AppButton'
import { ErrorMessage } from '@/components/ErrorMessage'
import { SelectCategoryModal } from '@/components/SelectCategoryModal'
import { TransactionTypeSelector } from '@/components/TransactionTypeSelector'
import { useBottomSheetContext } from '@/context/bottom-sheet.context'
import { useSnackbarContext } from '@/context/snackbar.context'
import { useTransactionContext } from '@/context/transaction.context'
import { colors } from '@/shared/colors'
import { useErrorHandler } from '@/shared/hooks/useErrorHandler'
import { CreateTransactionRequest } from '@/shared/interfaces/http/createTransactionRequest'
import { MaterialIcons } from '@expo/vector-icons'
import { useState } from 'react'
import { Text, TextInput, TouchableOpacity, View } from 'react-native'
import CurrencyInput from 'react-native-currency-input'
import * as yup from 'yup'
import { transactionSchema } from './schema'

type FormErrors = Record<keyof CreateTransactionRequest, string>

export const NewTransaction = () => {
  const { closeBottomSheet } = useBottomSheetContext()
  const { createTransaction, refreshTransactions } = useTransactionContext()
  const { notify } = useSnackbarContext()
  const { errorHandler } = useErrorHandler()

  const [transaction, setTransaction] = useState<CreateTransactionRequest>({
    description: '',
    typeId: 0,
    categoryId: 0,
    value: 0,
  })
  const [errors, setErrors] = useState<FormErrors>({} as FormErrors)
  const [isLoading, setIsLoading] = useState(false)

  const updateField = (
    key: keyof CreateTransactionRequest,
    value: string | number,
  ) => {
    setTransaction((prev) => ({ ...prev, [key]: value }))
  }

  const handleCreate = async () => {
    try {
      setIsLoading(true)
      await transactionSchema.validate(transaction, { abortEarly: false })

      await createTransaction(transaction)
      await refreshTransactions()

      notify({
        message: 'Transação criada com sucesso',
        messageType: 'success',
      })
      closeBottomSheet()
    } catch (error) {
      if (error instanceof yup.ValidationError) {
        const formErrors = {} as FormErrors

        error.inner.forEach((err) => {
          if (err.path) {
            formErrors[err.path as keyof CreateTransactionRequest] = err.message
          }
        })

        setErrors(formErrors)
        return
      }

      errorHandler(error, 'Falha ao criar a transação')
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <View className="px-8">
      <View className="w-full flex-row items-center justify-between">
        <Text className="text-white text-xl font-bold">Nova transação</Text>
        <TouchableOpacity onPress={closeBottomSheet}>
          <MaterialIcons name="close" color={colors.gray[700]} size={20} />
        </TouchableOpacity>
      </View>

      <View className="flex-1 mt-8 mb-8">
        <TextInput
          className="text-white text-lg h-[50px] bg-background-primary my-2 rounded-md pl-4"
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
          <AppButton onPress={handleCreate} isLoading={isLoading}>
            Registrar
          </AppButton>
        </View>
      </View>
    </View>
  )
}
