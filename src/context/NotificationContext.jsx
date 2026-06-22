import React, { createContext, useContext, useReducer, useCallback } from 'react'
import { MOCK_NOTIFICATIONS } from '../data/mockNotifications'

const NotificationContext = createContext(null)

const notifReducer = (state, action) => {
  switch (action.type) {
    case 'MARK_READ':
      return {
        ...state,
        notifications: state.notifications.map(n =>
          n.id === action.payload ? { ...n, isRead: true } : n
        ),
      }
    case 'MARK_ALL_READ':
      return {
        ...state,
        notifications: state.notifications.map(n => ({ ...n, isRead: true })),
      }
    case 'ADD_NOTIFICATION':
      return {
        ...state,
        notifications: [action.payload, ...state.notifications],
      }
    default:
      return state
  }
}

const initialState = {
  notifications: MOCK_NOTIFICATIONS,
}

export const NotificationProvider = ({ children }) => {
  const [state, dispatch] = useReducer(notifReducer, initialState)

  const unreadCount = state.notifications.filter(n => !n.isRead).length

  const markAsRead = useCallback((id) => {
    dispatch({ type: 'MARK_READ', payload: id })
  }, [])

  const markAllAsRead = useCallback(() => {
    dispatch({ type: 'MARK_ALL_READ' })
  }, [])

  return (
    <NotificationContext.Provider value={{
      notifications: state.notifications,
      unreadCount,
      markAsRead,
      markAllAsRead,
    }}>
      {children}
    </NotificationContext.Provider>
  )
}

export const useNotificationContext = () => {
  const context = useContext(NotificationContext)
  if (!context) throw new Error('useNotificationContext must be used within NotificationProvider')
  return context
}