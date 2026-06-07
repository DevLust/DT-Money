import { useTransactionContext } from '@/context/transaction.context'
import { colors } from '@/shared/colors'
import { TransactionTypes } from '@/shared/enums/transactionTypes'
import { MaterialIcons } from '@expo/vector-icons'
import { format } from 'date-fns'
import { ptBR } from 'date-fns/locale'
import { FC } from 'react'
import { Text, View } from 'react-native'

type CardType = TransactionTypes | 'total'

interface TransactionCardProps {
  type: CardType
  amount: number
}

const cardInfo: Record<
  CardType,
  { label: string; bgColor: string; icon: keyof typeof MaterialIcons.glyphMap; iconColor: string }
> = {
  [TransactionTypes.revenue]: {
    label: 'Entrada',
    bgColor: 'background-tertiary',
    icon: 'arrow-circle-up',
    iconColor: colors['accent-brand-light'],
  },
  [TransactionTypes.expense]: {
    label: 'Saída',
    bgColor: 'background-tertiary',
    icon: 'arrow-circle-down',
    iconColor: colors['accent-red'],
  },
  total: {
    label: 'Total',
    bgColor: 'accent-brand-background-primary',
    icon: 'attach-money',
    iconColor: colors.white,
  },
}

export const TransactionCard: FC<TransactionCardProps> = ({ amount, type }) => {
  const { transactions } = useTransactionContext()
  const info = cardInfo[type]

  const lastTransaction = transactions.find(
    ({ type: transactionType }) => transactionType.id === type,
  )

  return (
    <View
      className={`bg-${info.bgColor} min-w-[280px] rounded-6 px-8 py-6 justify-between mr-6`}
    >
      <View className="flex-row justify-between items-center mb-1">
        <Text className="text-white text-base">{info.label}</Text>
        <MaterialIcons name={info.icon} color={info.iconColor} size={26} />
      </View>

      <View>
        <Text className="text-2xl text-gray-400 font-bold">
          R$ {amount.toFixed(2).replace('.', ',')}
        </Text>

        {type !== 'total' && (
          <Text className="text-gray-700">
            {lastTransaction?.createdAt
              ? format(
                  new Date(lastTransaction.createdAt),
                  `'Última ${info.label.toLowerCase()} em' d 'de' MMMM`,
                  { locale: ptBR },
                )
              : 'Nenhuma transação encontrada'}
          </Text>
        )}
      </View>
    </View>
  )
}
