import React, { createContext, useContext, useReducer, useCallback } from 'react'
import { MOCK_POSTS } from '../data/mockPosts'
import { MOCK_USERS, MOCK_CURRENT_USER } from '../data/mockUsers'
import { generateId } from '../utils/generateId'

const FeedContext = createContext(null)

const feedReducer = (state, action) => {
  switch (action.type) {
    case 'SET_POSTS':
      return { ...state, posts: action.payload }
    case 'ADD_POST':
      return { ...state, posts: [action.payload, ...state.posts] }
    case 'DELETE_POST':
      return { ...state, posts: state.posts.filter(p => p.id !== action.payload) }
    case 'UPDATE_POST':
      return {
        ...state,
        posts: state.posts.map(p =>
          p.id === action.payload.id ? { ...p, ...action.payload } : p
        ),
      }
    case 'SET_LOADING':
      return { ...state, isLoading: action.payload }
    case 'SET_PAGE':
      return { ...state, page: action.payload }
    case 'SET_HAS_MORE':
      return { ...state, hasMore: action.payload }
    default:
      return state
  }
}

const initialState = {
  posts: MOCK_POSTS,
  isLoading: false,
  hasMore: true,
  page: 1,
}

export const FeedProvider = ({ children }) => {
  const [state, dispatch] = useReducer(feedReducer, initialState)

  const addPost = useCallback((content) => {
    const newPost = {
      id: generateId(),
      authorId: MOCK_CURRENT_USER.id,
      content,
      mediaUrl: null,
      mediaType: null,
      likesCount: 0,
      commentsCount: 0,
      repostsCount: 0,
      createdAt: new Date().toISOString(),
      isLiked: false,
      isBookmarked: false,
      tags: [],
    }
    dispatch({ type: 'ADD_POST', payload: newPost })
    return newPost
  }, [])

  const deletePost = useCallback((postId) => {
    dispatch({ type: 'DELETE_POST', payload: postId })
  }, [])

  const updatePost = useCallback((postData) => {
    dispatch({ type: 'UPDATE_POST', payload: postData })
  }, [])

  const loadMorePosts = useCallback(() => {
    if (state.isLoading || !state.hasMore) return
    dispatch({ type: 'SET_LOADING', payload: true })
    setTimeout(() => {
      dispatch({ type: 'SET_PAGE', payload: state.page + 1 })
      if (state.page >= 3) {
        dispatch({ type: 'SET_HAS_MORE', payload: false })
      }
      dispatch({ type: 'SET_LOADING', payload: false })
    }, 800)
  }, [state.isLoading, state.hasMore, state.page])

  const getPostWithAuthor = useCallback((post) => {
    const allUsers = [MOCK_CURRENT_USER, ...MOCK_USERS]
    const author = allUsers.find(u => u.id === post.authorId) || MOCK_CURRENT_USER
    return { ...post, author }
  }, [])

  return (
    <FeedContext.Provider value={{
      ...state,
      addPost,
      deletePost,
      updatePost,
      loadMorePosts,
      getPostWithAuthor,
    }}>
      {children}
    </FeedContext.Provider>
  )
}

export const useFeedContext = () => {
  const context = useContext(FeedContext)
  if (!context) throw new Error('useFeedContext must be used within FeedProvider')
  return context
}