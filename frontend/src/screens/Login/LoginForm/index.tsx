import { AppButton } from '@/components/AppButton'
import { AppInput } from '@/components/AppInput'
import { ErrorMessage } from '@/components/ErrorMessage'
import { useAuthContext } from '@/context/auth.context'
import { useErrorHandler } from '@/shared/hooks/useErrorHandler'
import { yupResolver } from '@hookform/resolvers/yup'
import { useForm } from 'react-hook-form'
import { View } from 'react-native'
import { loginSchema } from '../schema'

interface FormLoginParams {
  email: string
  password: string
}

export const LoginForm = () => {
  const { handleAuthenticate } = useAuthContext()
  const { errorHandler } = useErrorHandler()

  const {
    control,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<FormLoginParams>({
    resolver: yupResolver(loginSchema),
    defaultValues: { email: '', password: '' },
  })

  const onSubmit = async ({ email, password }: FormLoginParams) => {
    try {
      await handleAuthenticate({ email, password })
    } catch (error) {
      errorHandler(error, 'Falha ao fazer login')
    }
  }

  return (
    <View className="w-full">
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
          Entrar
        </AppButton>
      </View>
    </View>
  )
}
