import { useAuthContext } from '@/context/auth.context'
import { Loading } from '@/screens/Loading'
import { NavigationContainer } from '@react-navigation/native'
import { useEffect, useState } from 'react'
import { PrivateRoutes } from './PrivateRoutes'
import { PublicRoutes } from './PublicRoutes'

const NavigationRoutes = () => {
  const { user, token, restoreUserSession } = useAuthContext()
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    const restore = async () => {
      await restoreUserSession()
      setIsLoading(false)
    }

    restore()
  }, [])

  if (isLoading) {
    return <Loading />
  }

  return (
    <NavigationContainer>
      {user && token ? <PrivateRoutes /> : <PublicRoutes />}
    </NavigationContainer>
  )
}

export default NavigationRoutes
