import React from 'react'
import { RouterProvider } from 'react-router-dom'
import { router } from './router'
import { AuthProvider } from './context/AuthContext'
import { FeedProvider } from './context/FeedContext'
import { UserProvider } from './context/UserContext'
import { InteractionProvider } from './context/InteractionContext'
import { NotificationProvider } from './context/NotificationContext'

const App = () => {
  return (
    <AuthProvider>
      <UserProvider>
        <FeedProvider>
          <InteractionProvider>
            <NotificationProvider>
              <RouterProvider router={router} />
            </NotificationProvider>
          </InteractionProvider>
        </FeedProvider>
      </UserProvider>
    </AuthProvider>
  )
}

export default App