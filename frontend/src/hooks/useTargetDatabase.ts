import { Target } from '@/database/types'
import { useSQLiteContext } from 'expo-sqlite'
import { useCallback } from 'react'

export function useTargetDatabase() {
  const db = useSQLiteContext()

  const create = useCallback(
    async (name: string, amount: number) => {
      const result = await db.runAsync(
        'INSERT INTO targets (name, amount) VALUES ($name, $amount)',
        { $name: name, $amount: amount },
      )
      return result.lastInsertRowId
    },
    [db],
  )

  const getAll = useCallback(async (): Promise<Target[]> => {
    return db.getAllAsync<Target>(
      'SELECT * FROM targets ORDER BY created_at DESC',
    )
  }, [db])

  const getById = useCallback(
    async (id: number): Promise<Target | null> => {
      return db.getFirstAsync<Target>(
        'SELECT * FROM targets WHERE id = $id',
        { $id: id },
      )
    },
    [db],
  )

  const update = useCallback(
    async (id: number, name: string, amount: number) => {
      await db.runAsync(
        `UPDATE targets
         SET name = $name, amount = $amount, updated_at = CURRENT_TIMESTAMP
         WHERE id = $id`,
        { $id: id, $name: name, $amount: amount },
      )
    },
    [db],
  )

  const remove = useCallback(
    async (id: number) => {
      await db.runAsync('DELETE FROM targets WHERE id = $id', { $id: id })
    },
    [db],
  )

  return { create, getAll, getById, update, remove }
}
