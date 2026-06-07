import { AppButton } from '@/components/AppButton'
import { AppInput } from '@/components/AppInput'
import { ErrorMessage } from '@/components/ErrorMessage'
import { useAuthContext } from '@/context/auth.context'
import { useErrorHandler } from '@/shared/hooks/useErrorHandler'
import { yupResolver } from '@hookform/resolvers/yup'
import { useForm } from 'react-hook-form'
import { View } from 'react-native'
import { registerSchema } from '../schema'

interface FormRegisterParams {
  name: string
  email: string
  password: string
}

export const RegisterForm = () => {
  const { handleRegister } = useAuthContext()
  const { errorHandler } = useErrorHandler()

  const {
    control,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<FormRegisterParams>({
    resolver: yupResolver(registerSchema),
    defaultValues: { name: '', email: '', password: '' },
  })

  const onSubmit = async ({ name, email, password }: FormRegisterParams) => {
    try {
      await handleRegister({ name, email, password })
    } catch (error) {
      errorHandler(error, 'Falha ao criar a conta')
    }
  }

  return (
    <View className="w-full">
      <AppInput
        name="name"
        control={control}
        label="Nome"
        leftIconName="person-outline"
        placeholder="Digite seu nome"
      />
      {errors.name && <ErrorMessage>{errors.name.message}</ErrorMessage>}

      <AppInput
        name="email"
        control={control}
        label="E-mail"
        leftIconName="mail-outline"
        placeholder="Digite seu e-mail"
        keyboardType="email-address"
        autoCapitalize="none"
      />
      {errors.email && <ErrorMessage>{errors.email.message}</ErrorMessage>}

      <AppInput
        name="password"
        control={control}
        label="Senha"
        leftIconName="lock-outline"
        placeholder="Digite sua senha"
        secureTextEntry
      />
      {errors.password && (
        <ErrorMessage>{errors.password.message}</ErrorMessage>
      )}

      <View className="mt-4">
        <AppButton onPress={handleSubmit(onSubmit)} isLoading={isSubmitting}>
          Cadastrar
        </AppButton>
      </View>
    </View>
  )
}
