import * as AuthService from '@/shared/services/dtMoney/auth.service'
import { IUser } from '@/shared/interfaces/user.interface'
import AsyncStorage from '@react-native-async-storage/async-storage'
import {
  FC,
  PropsWithChildren,
  createContext,
  useContext,
  useState,
} from 'react'

interface AuthenticateParams {
  email: string
  password: string
}

interface RegisterParams {
  name: string
  email: string
  password: string
}

type AuthContextType = {
  user: IUser | null
  token: string | null
  handleAuthenticate: (params: AuthenticateParams) => Promise<void>
  handleRegister: (params: RegisterParams) => Promise<void>
  handleLogout: () => Promise<void>
  restoreUserSession: () => Promise<string | null>
}

export const AuthContext = createContext({} as AuthContextType)

export const AuthContextProvider: FC<PropsWithChildren> = ({ children }) => {
  const [user, setUser] = useState<IUser | null>(null)
  const [token, setToken] = useState<string | null>(null)

  const handleAuthenticate = async ({
    email,
    password,
  }: AuthenticateParams) => {
    const { user, token } = await AuthService.authenticate({ email, password })

    await AsyncStorage.setItem('dt-money-user', JSON.stringify({ user, token }))

    setUser(user)
    setToken(token)
  }

  const handleRegister = async ({ name, email, password }: RegisterParams) => {
    const { user, token } = await AuthService.registerUser({
      name,
      email,
      password,
    })

    await AsyncStorage.setItem('dt-money-user', JSON.stringify({ user, token }))

    setUser(user)
    setToken(token)
  }

  const handleLogout = async () => {
    await AsyncStorage.clear()

    setUser(null)
    setToken(null)
  }

  const restoreUserSession = async () => {
    const userData = await AsyncStorage.getItem('dt-money-user')

    if (userData) {
      const { user, token } = JSON.parse(userData)
      setUser(user)
      setToken(token)
      return token
    }

    return null
  }

  return (
    <AuthContext.Provider
      value={{
        user,
        token,
        handleAuthenticate,
        handleRegister,
        handleLogout,
        restoreUserSession,
      }}
    >
      {children}
    </AuthContext.Provider>
  )
}

export const useAuthContext = () => {
  const context = useContext(AuthContext)
  return context
}
