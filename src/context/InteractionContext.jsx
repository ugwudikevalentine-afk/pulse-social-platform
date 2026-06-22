import React, { createContext, useContext, useReducer, useCallback } from 'react'
import { MOCK_COMMENTS } from '../data/mockComments'
import { MOCK_POSTS } from '../data/mockPosts'
import { generateId } from '../utils/generateId'
import { MOCK_CURRENT_USER } from '../data/mockUsers'

const InteractionContext = createContext(null)

const initialLikedIds = new Set(
  MOCK_POSTS.filter(p => p.isLiked).map(p => p.id)
)
const initialBookmarkedIds = new Set(
  MOCK_POSTS.filter(p => p.isBookmarked).map(p => p.id)
)

const interactionReducer = (state, action) => {
  switch (action.type) {
    case 'TOGGLE_LIKE': {
      const newLiked = new Set(state.likedPostIds)
      if (newLiked.has(action.payload)) {
        newLiked.delete(action.payload)
      } else {
        newLiked.add(action.payload)
      }
      return { ...state, likedPostIds: newLiked }
    }
    case 'TOGGLE_BOOKMARK': {
      const newBookmarked = new Set(state.bookmarkedPostIds)
      if (newBookmarked.has(action.payload)) {
        newBookmarked.delete(action.payload)
      } else {
        newBookmarked.add(action.payload)
      }
      return { ...state, bookmarkedPostIds: newBookmarked }
    }
    case 'ADD_COMMENT': {
      const existing = state.comments[action.payload.postId] || []
      return {
        ...state,
        comments: {
          ...state.comments,
          [action.payload.postId]: [action.payload, ...existing],
        },
      }
    }
    case 'TOGGLE_COMMENT_LIKE': {
      const { postId, commentId } = action.payload
      const postComments = state.comments[postId] || []
      return {
        ...state,
        comments: {
          ...state.comments,
          [postId]: postComments.map(c =>
            c.id === commentId
              ? {
                  ...c,
                  isLiked: !c.isLiked,
                  likesCount: c.isLiked ? c.likesCount - 1 : c.likesCount + 1,
                }
              : c
          ),
        },
      }
    }
    default:
      return state
  }
}

const initialState = {
  likedPostIds: initialLikedIds,
  bookmarkedPostIds: initialBookmarkedIds,
  comments: MOCK_COMMENTS,
}

export const InteractionProvider = ({ children }) => {
  const [state, dispatch] = useReducer(interactionReducer, initialState)

  const toggleLike = useCallback((postId) => {
    dispatch({ type: 'TOGGLE_LIKE', payload: postId })
  }, [])

  const toggleBookmark = useCallback((postId) => {
    dispatch({ type: 'TOGGLE_BOOKMARK', payload: postId })
  }, [])

  const addComment = useCallback((postId, content) => {
    const newComment = {
      id: generateId(),
      postId,
      authorId: MOCK_CURRENT_USER.id,
      content,
      likesCount: 0,
      isLiked: false,
      createdAt: new Date().toISOString(),
      parentCommentId: null,
    }
    dispatch({ type: 'ADD_COMMENT', payload: newComment })
    return newComment
  }, [])

  const toggleCommentLike = useCallback((postId, commentId) => {
    dispatch({ type: 'TOGGLE_COMMENT_LIKE', payload: { postId, commentId } })
  }, [])

  const getComments = useCallback((postId) => {
    return state.comments[postId] || []
  }, [state.comments])

  const isLiked = useCallback((postId) => {
    return state.likedPostIds.has(postId)
  }, [state.likedPostIds])

  const isBookmarked = useCallback((postId) => {
    return state.bookmarkedPostIds.has(postId)
  }, [state.bookmarkedPostIds])

  return (
    <InteractionContext.Provider value={{
      ...state,
      toggleLike,
      toggleBookmark,
      addComment,
      toggleCommentLike,
      getComments,
      isLiked,
      isBookmarked,
    }}>
      {children}
    </InteractionContext.Provider>
  )
}

export const useInteractionContext = () => {
  const context = useContext(InteractionContext)
  if (!context) throw new Error('useInteractionContext must be used within InteractionProvider')
  return context
}