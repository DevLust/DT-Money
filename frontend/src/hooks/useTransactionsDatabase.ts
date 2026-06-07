import { LocalTransaction } from '@/database/types'
import { useSQLiteContext } from 'expo-sqlite'
import { useCallback } from 'react'

export function useTransactionsDatabase() {
  const db = useSQLiteContext()

  const create = useCallback(
    async (targetId: number, amount: number, observation?: string) => {
      const result = await db.runAsync(
        `INSERT INTO transactions (target_id, amount, observation)
         VALUES ($targetId, $amount, $observation)`,
        {
          $targetId: targetId,
          $amount: amount,
          $observation: observation ?? null,
        },
      )
      return result.lastInsertRowId
    },
    [db],
  )

  const getByTargetId = useCallback(
    async (targetId: number): Promise<LocalTransaction[]> => {
      return db.getAllAsync<LocalTransaction>(
        `SELECT * FROM transactions
         WHERE target_id = $targetId
         ORDER BY created_at DESC`,
        { $targetId: targetId },
      )
    },
    [db],
  )

  const getTotalByTargetId = useCallback(
    async (targetId: number): Promise<number> => {
      const result = await db.getFirstAsync<{ total: number }>(
        `SELECT COALESCE(SUM(amount), 0) as total
         FROM transactions
         WHERE target_id = $targetId`,
        { $targetId: targetId },
      )
      return result?.total ?? 0
    },
    [db],
  )

  const remove = useCallback(
    async (id: number) => {
      await db.runAsync('DELETE FROM transactions WHERE id = $id', { $id: id })
    },
    [db],
  )

  return { create, getByTargetId, getTotalByTargetId, remove }
}
