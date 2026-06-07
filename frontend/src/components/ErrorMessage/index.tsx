import { colors } from '@/shared/colors'
import { MaterialIcons } from '@expo/vector-icons'
import { FC, PropsWithChildren } from 'react'
import { Text, View } from 'react-native'

export const ErrorMessage: FC<PropsWithChildren> = ({ children }) => {
  return (
    <View className="flex-row items-center mb-2 mt-1">
      <MaterialIcons
        name="error-outline"
        size={16}
        color={colors['accent-red']}
      />
      <Text className="text-accent-red ml-1 text-sm">{children}</Text>
    </View>
  )
}
