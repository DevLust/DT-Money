import { useTransactionContext } from '@/context/transaction.context'
import { colors } from '@/shared/colors'
import { useErrorHandler } from '@/shared/hooks/useErrorHandler'
import { useEffect } from 'react'
import { ActivityIndicator, FlatList, RefreshControl } from 'react-native'
import { SafeAreaView } from 'react-native-safe-area-context'
import { EmptyList } from './EmptyList'
import { ListHeader } from './ListHeader'
import { TransactionCard } from './TransactionCard'

export const Home = () => {
  const {
    fetchCategories,
    fetchTransactions,
    loadMoreTransactions,
    refreshTransactions,
    transactions,
    loadings,
    handleLoadings,
  } = useTransactionContext()
  const { errorHandler } = useErrorHandler()

  const fetchInitialData = async () => {
    try {
      handleLoadings('initial', true)
      await Promise.all([fetchCategories(), fetchTransactions({ page: 1 })])
    } catch (error) {
      errorHandler(error, 'Falha ao buscar dados iniciais')
    } finally {
      handleLoadings('initial', false)
    }
  }

  const handleLoadMore = async () => {
    try {
      handleLoadings('loadMore', true)
      await loadMoreTransactions()
    } catch (error) {
      errorHandler(error, 'Falha ao carregar mais transações')
    } finally {
      handleLoadings('loadMore', false)
    }
  }

  const handleRefresh = async () => {
    try {
      handleLoadings('refresh', true)
      await refreshTransactions()
    } catch (error) {
      errorHandler(error, 'Falha ao atualizar as transações')
    } finally {
      handleLoadings('refresh', false)
    }
  }

  useEffect(() => {
    fetchInitialData()
  }, [])

  return (
    <SafeAreaView className="flex-1 bg-background-primary" edges={['top']}>
      <FlatList
        className="bg-background-secondary"
        data={transactions}
        keyExtractor={(item) => `transaction-${item.id}`}
        renderItem={({ item }) => <TransactionCard transaction={item} />}
        ListHeaderComponent={ListHeader}
        ListEmptyComponent={!loadings.initial ? <EmptyList /> : null}
        onEndReached={handleLoadMore}
        onEndReachedThreshold={0.5}
        refreshControl={
          <RefreshControl
            refreshing={loadings.refresh}
            onRefresh={handleRefresh}
            tintColor={colors['accent-brand-light']}
          />
        }
        ListFooterComponent={
          loadings.loadMore ? (
            <ActivityIndicator
              className="my-4"
              color={colors['accent-brand-light']}
            />
          ) : null
        }
      />
    </SafeAreaView>
  )
}
