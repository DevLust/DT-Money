import { FC, PropsWithChildren } from 'react'
import {
  ActivityIndicator,
  Text,
  TouchableOpacity,
  TouchableOpacityProps,
} from 'react-native'

interface AppButtonProps extends TouchableOpacityProps {
  isLoading?: boolean
}

export const AppButton: FC<PropsWithChildren<AppButtonProps>> = ({
  children,
  isLoading,
  ...rest
}) => {
  return (
    <TouchableOpacity
      className="bg-accent-brand h-[50px] rounded-md items-center justify-center"
      activeOpacity={0.8}
      disabled={isLoading}
      {...rest}
    >
      {isLoading ? (
        <ActivityIndicator color="#FFFFFF" />
      ) : (
        <Text className="text-white font-bold text-base">{children}</Text>
      )}
    </TouchableOpacity>
  )
}
