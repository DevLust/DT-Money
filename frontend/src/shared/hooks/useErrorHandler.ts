import { useSnackbarContext } from '@/context/snackbar.context'
import { AppError } from '@/shared/helpers/appError'

export const useErrorHandler = () => {
  const { notify } = useSnackbarContext()

  const errorHandler = (error: unknown, defaultMessage: string) => {
    if (error instanceof AppError) {
      notify({ message: error.message, messageType: 'error' })
      return
    }

    notify({ message: defaultMessage, messageType: 'error' })
  }

  return { errorHandler }
}
