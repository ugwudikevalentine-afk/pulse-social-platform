import React, { createContext, useContext, useReducer, useCallback } from 'react'
import { MOCK_USERS, SUGGESTED_USERS } from '../data/mockUsers'

const UserContext = createContext(null)

const userReducer = (state, action) => {
  switch (action.type) {
    case 'FOLLOW_USER':
      return {
        ...state,
        followingIds: [...state.followingIds, action.payload],
        users: state.users.map(u =>
          u.id === action.payload
            ? { ...u, isFollowing: true, followersCount: u.followersCount + 1 }
            : u
        ),
      }
    case 'UNFOLLOW_USER':
      return {
        ...state,
        followingIds: state.followingIds.filter(id => id !== action.payload),
        users: state.users.map(u =>
          u.id === action.payload
            ? { ...u, isFollowing: false, followersCount: u.followersCount - 1 }
            : u
        ),
      }
    default:
      return state
  }
}

const initialFollowing = MOCK_USERS
  .filter(u => u.isFollowing)
  .map(u => u.id)

const initialState = {
  users: MOCK_USERS,
  suggestedUsers: SUGGESTED_USERS,
  followingIds: initialFollowing,
}

export const UserProvider = ({ children }) => {
  const [state, dispatch] = useReducer(userReducer, initialState)

  const followUser = useCallback((userId) => {
    dispatch({ type: 'FOLLOW_USER', payload: userId })
  }, [])

  const unfollowUser = useCallback((userId) => {
    dispatch({ type: 'UNFOLLOW_USER', payload: userId })
  }, [])

  const isFollowing = useCallback((userId) => {
    return state.followingIds.includes(userId)
  }, [state.followingIds])

  const getUserById = useCallback((userId) => {
    return state.users.find(u => u.id === userId)
  }, [state.users])

  return (
    <UserContext.Provider value={{
      ...state,
      followUser,
      unfollowUser,
      isFollowing,
      getUserById,
    }}>
      {children}
    </UserContext.Provider>
  )
}

export const useUserContext = () => {
  const context = useContext(UserContext)
  if (!context) throw new Error('useUserContext must be used within UserProvider')
  return context
}