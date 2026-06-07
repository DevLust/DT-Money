import { DismissKeyboardView } from '@/components/DismissKeyboard'
import { colors } from '@/shared/colors'
import { MaterialIcons } from '@expo/vector-icons'
import { useNavigation } from '@react-navigation/native'
import { Text, TouchableOpacity, View } from 'react-native'
import { RegisterForm } from './RegisterForm'

export const Register = () => {
  const navigation = useNavigation<any>()

  return (
    <DismissKeyboardView>
      <View className="flex-1 px-8 justify-center">
        <View className="flex-row items-center justify-center mb-12">
          <MaterialIcons
            name="attach-money"
            size={40}
            color={colors['accent-brand-light']}
          />
          <Text className="text-white text-3xl font-bold">DT Money</Text>
        </View>

        <Text className="text-white text-2xl font-bold mb-8">
          Crie sua conta
        </Text>

        <RegisterForm />

        <TouchableOpacity
          className="mt-8 items-center"
          onPress={() => navigation.goBack()}
        >
          <Text className="text-gray-300">
            Já tem uma conta?{' '}
            <Text className="text-accent-brand-light font-bold">Entrar</Text>
          </Text>
        </TouchableOpacity>
      </View>
    </DismissKeyboardView>
  )
}
