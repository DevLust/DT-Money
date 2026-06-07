import { useSnackbarContext } from '@/context/snackbar.context'
import { MaterialIcons } from '@expo/vector-icons'
import { Text, View } from 'react-native'

export const SnackBar = () => {
  const { message, messageType } = useSnackbarContext()

  if (!message || !messageType) {
    return null
  }

  const bgColor =
    messageType === 'success' ? 'bg-accent-brand' : 'bg-accent-red'

  return (
    <View
      className={`${bgColor} absolute bottom-10 left-6 right-6 flex-row items-center p-4 rounded-md`}
    >
      <MaterialIcons
        name={messageType === 'success' ? 'check-circle' : 'error'}
        size={22}
        color="#FFFFFF"
      />
      <Text className="text-white ml-2 flex-1 font-medium">{message}</Text>
    </View>
  )
}
