import { dtMoneyApi } from '@/shared/api/dtmoney'
import { IAuthenticateResponse } from '@/shared/interfaces/http/authenticate-response'

interface AuthenticateParams {
  email: string
  password: string
}

interface RegisterParams {
  name: string
  email: string
  password: string
}

export const authenticate = async ({
  email,
  password,
}: AuthenticateParams): Promise<IAuthenticateResponse> => {
  const { data } = await dtMoneyApi.post<IAuthenticateResponse>('/auth/login', {
    email,
    password,
  })

  return data
}

export const registerUser = async ({
  name,
  email,
  password,
}: RegisterParams): Promise<IAuthenticateResponse> => {
  const { data } = await dtMoneyApi.post<IAuthenticateResponse>(
    '/auth/register',
    {
      name,
      email,
      password,
    },
  )

  return data
}
