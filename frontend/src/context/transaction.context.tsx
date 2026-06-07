import { CreateTransactionRequest } from '@/shared/interfaces/http/createTransactionRequest'
import { TransactionCategory } from '@/shared/interfaces/http/transaction-category-response'
import { UpdateTransactionRequest } from '@/shared/interfaces/http/update-transaction-request'
import { Pagination } from '@/shared/interfaces/pagination'
import { TotalTransactions } from '@/shared/interfaces/total-transactions'
import { Transaction } from '@/shared/interfaces/transaction'
import * as TransactionService from '@/shared/services/dtMoney/transaction.service'
import {
  FC,
  PropsWithChildren,
  createContext,
  useCallback,
  useContext,
  useState,
} from 'react'

interface FetchTransactionsParams {
  page?: number
}

interface Loadings {
  initial: boolean
  refresh: boolean
  loadMore: boolean
}

type LoadingKey = keyof Loadings

type TransactionContextType = {
  fetchCategories: () => Promise<void>
  fetchTransactions: (params?: FetchTransactionsParams) => Promise<void>
  loadMoreTransactions: () => Promise<void>
  refreshTransactions: () => Promise<void>
  createTransaction: (transaction: CreateTransactionRequest) => Promise<void>
  deleteTransaction: (id: number) => Promise<void>
  updateTransaction: (transaction: UpdateTransactionRequest) => Promise<void>
  categories: TransactionCategory[]
  transactions: Transaction[]
  totalTransactions: TotalTransactions
  pagination: Pagination
  loadings: Loadings
  handleLoadings: (key: LoadingKey, value: boolean) => void
  searchText: string
  setSearchText: (text: string) => void
}

export const TransactionContext = createContext({} as TransactionContextType)

export const TransactionContextProvider: FC<PropsWithChildren> = ({
  children,
}) => {
  const [categories, setCategories] = useState<TransactionCategory[]>([])
  const [transactions, setTransactions] = useState<Transaction[]>([])
  const [totalTransactions, setTotalTransactions] = useState<TotalTransactions>(
    {
      expense: 0,
      revenue: 0,
      total: 0,
    },
  )
  const [pagination, setPagination] = useState<Pagination>({
    page: 1,
    perPage: 10,
    totalRows: 0,
    totalPages: 0,
  })
  const [loadings, setLoadings] = useState<Loadings>({
    initial: false,
    refresh: false,
    loadMore: false,
  })
  const [searchText, setSearchText] = useState('')

  const handleLoadings = (key: LoadingKey, value: boolean) => {
    setLoadings((prevState) => ({ ...prevState, [key]: value }))
  }

  const fetchCategories = async () => {
    const categoriesResponse =
      await TransactionService.getTransactionCategories()
    setCategories(categoriesResponse)
  }

  const fetchTransactions = useCallback(
    async ({ page = 1 }: FetchTransactionsParams = {}) => {
      const transactionResponse = await TransactionService.getTransactions({
        page,
        perPage: pagination.perPage,
        ...(searchText ? { searchText } : {}),
      })

      setTransactions((prevState) =>
        page === 1
          ? transactionResponse.data
          : [...prevState, ...transactionResponse.data],
      )
      setTotalTransactions(transactionResponse.totalTransactions)
      setPagination({
        page: transactionResponse.page,
        perPage: transactionResponse.perPage,
        totalRows: transactionResponse.totalRows,
        totalPages: transactionResponse.totalPages,
      })
    },
    [pagination.perPage, searchText],
  )

  const refreshTransactions = useCallback(async () => {
    const transactionResponse = await TransactionService.getTransactions({
      page: 1,
      perPage: Math.max(pagination.page * pagination.perPage, pagination.perPage),
      ...(searchText ? { searchText } : {}),
    })

    setTransactions(transactionResponse.data)
    setTotalTransactions(transactionResponse.totalTransactions)
    setPagination((prevState) => ({
      ...prevState,
      totalRows: transactionResponse.totalRows,
      totalPages: transactionResponse.totalPages,
    }))
  }, [pagination.page, pagination.perPage, searchText])

  const loadMoreTransactions = useCallback(async () => {
    if (loadings.loadMore || pagination.page >= pagination.totalPages) {
      return
    }

    await fetchTransactions({ page: pagination.page + 1 })
  }, [
    fetchTransactions,
    loadings.loadMore,
    pagination.page,
    pagination.totalPages,
  ])

  const createTransaction = async (transaction: CreateTransactionRequest) => {
    await TransactionService.createTransaction(transaction)
  }

  const deleteTransaction = async (id: number) => {
    await TransactionService.deleteTransaction(id)
    await refreshTransactions()
  }

  const updateTransaction = async (transaction: UpdateTransactionRequest) => {
    await TransactionService.updateTransaction(transaction)
    await refreshTransactions()
  }

  return (
    <TransactionContext.Provider
      value={{
        categories,
        transactions,
        totalTransactions,
        pagination,
        loadings,
        handleLoadings,
        searchText,
        setSearchText,
        fetchCategories,
        fetchTransactions,
        loadMoreTransactions,
        refreshTransactions,
        createTransaction,
        deleteTransaction,
        updateTransaction,
      }}
    >
      {children}
    </TransactionContext.Provider>
  )
}

export const useTransactionContext = () => {
  const context = useContext(TransactionContext)
  return context
}
