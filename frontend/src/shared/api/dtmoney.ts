import { AppError } from '@/shared/helpers/appError'
import { addTokenToRequest } from '@/shared/helpers/axios.helper'
import axios from 'axios'
import { Platform } from 'react-native'

function getBaseURL() {
  if (Platform.OS === 'android') {
    return 'http://10.0.2.2:3001'
  }

  if (Platform.OS === 'web' && typeof window !== 'undefined') {
    return `http://${window.location.hostname}:3001`
  }

  return 'http://localhost:3001'
}

export const dtMoneyApi = axios.create({
  baseURL: getBaseURL(),
})

addTokenToRequest(dtMoneyApi)

dtMoneyApi.interceptors.response.use(
  (response) => response,
  (error) => {
    const data = error.response?.data

    if (typeof data === 'string' && data.trim()) {
      return Promise.reject(new AppError(data))
    }

    if (data?.message) {
      return Promise.reject(new AppError(data.message))
    }

    if (error.message && !error.response) {
      return Promise.reject(new AppError(error.message))
    }

    return Promise.reject(new AppError('Falha na requisição'))
  },
)
