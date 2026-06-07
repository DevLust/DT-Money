import './src/styles/global.css'

import { SnackBar } from '@/components/SnackBar'
import { AuthContextProvider } from '@/context/auth.context'
import { BottomSheetProvider } from '@/context/bottom-sheet.context'
import { SnackbarContextProvider } from '@/context/snackbar.context'
import { TransactionContextProvider } from '@/context/transaction.context'
import { DatabaseProvider } from '@/database/DatabaseProvider'
import NavigationRoutes from '@/routes'
import { StatusBar } from 'expo-status-bar'
import { GestureHandlerRootView } from 'react-native-gesture-handler'
import { SafeAreaProvider } from 'react-native-safe-area-context'

export default function App() {
  return (
    <GestureHandlerRootView style={{ flex: 1 }}>
      <SafeAreaProvider>
        <DatabaseProvider>
          <SnackbarContextProvider>
            <AuthContextProvider>
              <TransactionContextProvider>
                <BottomSheetProvider>
                  <StatusBar style="light" />
                  <NavigationRoutes />
                  <SnackBar />
                </BottomSheetProvider>
              </TransactionContextProvider>
            </AuthContextProvider>
          </SnackbarContextProvider>
        </DatabaseProvider>
      </SafeAreaProvider>
    </GestureHandlerRootView>
  )
}
