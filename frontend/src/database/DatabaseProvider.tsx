import { Loading } from '@/screens/Loading'
import { SQLiteProvider } from 'expo-sqlite'
import { PropsWithChildren, Suspense } from 'react'
import { migrate } from './migrate'

export function DatabaseProvider({ children }: PropsWithChildren) {
  return (
    <SQLiteProvider databaseName="target.db" onInit={migrate} useSuspense>
      <Suspense fallback={<Loading />}>{children}</Suspense>
    </SQLiteProvider>
  )
}
