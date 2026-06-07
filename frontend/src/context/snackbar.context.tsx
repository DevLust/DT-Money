import {
  FC,
  PropsWithChildren,
  createContext,
  useContext,
  useState,
} from 'react'

export type SnackbarMessageType = 'error' | 'success'

interface NotifyMessageParams {
  message: string
  messageType: SnackbarMessageType
}

type SnackbarContextType = {
  message: string | null
  messageType: SnackbarMessageType | null
  notify: (params: NotifyMessageParams) => void
}

export const SnackbarContext = createContext({} as SnackbarContextType)

export const SnackbarContextProvider: FC<PropsWithChildren> = ({
  children,
}) => {
  const [message, setMessage] = useState<string | null>(null)
  const [messageType, setMessageType] = useState<SnackbarMessageType | null>(
    null,
  )

  const notify = ({ message, messageType }: NotifyMessageParams) => {
    setMessage(message)
    setMessageType(messageType)

    setTimeout(() => {
      setMessage(null)
      setMessageType(null)
    }, 3000)
  }

  return (
    <SnackbarContext.Provider value={{ message, messageType, notify }}>
      {children}
    </SnackbarContext.Provider>
  )
}

export const useSnackbarContext = () => {
  const context = useContext(SnackbarContext)
  return context
}
