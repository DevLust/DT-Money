import { NewTransaction } from '@/components/NewTransaction'
import { useAuthContext } from '@/context/auth.context'
import { useBottomSheetContext } from '@/context/bottom-sheet.context'
import { PrivateStackParamList } from '@/routes/PrivateRoutes'
import { colors } from '@/shared/colors'
import { MaterialIcons } from '@expo/vector-icons'
import { useNavigation } from '@react-navigation/native'
import { StackNavigationProp } from '@react-navigation/stack'
import { Platform, Text, TouchableOpacity, View } from 'react-native'

export const AppHeader = () => {
  const { handleLogout } = useAuthContext()
  const { openBottomSheet } = useBottomSheetContext()
  const navigation =
    useNavigation<StackNavigationProp<PrivateStackParamList>>()

  return (
    <View className="w-full flex-row p-8 justify-between items-center bg-background-primary">
      <View className="flex-row items-center">
        <MaterialIcons
          name="attach-money"
          size={30}
          color={colors['accent-brand-light']}
        />
        <Text className="text-white text-xl font-bold">DT Money</Text>
      </View>

      <View className="flex-row items-center">
        {Platform.OS !== 'web' && (
          <TouchableOpacity
            className="bg-background-tertiary w-[70px] items-center justify-center rounded-xl h-[50px] mr-2"
            onPress={() => navigation.navigate('Target')}
          >
            <MaterialIcons
              name="flag"
              size={22}
              color={colors['accent-brand-light']}
            />
          </TouchableOpacity>
        )}

        <TouchableOpacity
          className="bg-accent-brand w-[130px] items-center justify-center rounded-xl h-[50px]"
          onPress={() => openBottomSheet(<NewTransaction />, 0)}
        >
          <Text className="text-white font-bold text-sm">Nova transação</Text>
        </TouchableOpacity>

        <TouchableOpacity className="ml-4" onPress={handleLogout}>
          <MaterialIcons name="logout" size={26} color={colors.gray[400]} />
        </TouchableOpacity>
      </View>
    </View>
  )
}
