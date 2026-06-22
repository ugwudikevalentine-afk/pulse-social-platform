import React, { useState } from 'react'
import { Send } from 'lucide-react'
import Avatar from '../ui/Avatar'
import { useAuth } from '../../context/AuthContext'
import { useInteractionContext } from '../../context/InteractionContext'
import { useFeedContext } from '../../context/FeedContext'
import { MAX_COMMENT_LENGTH } from '../../utils/constants'

const CommentInput = ({ postId }) => {
  const { currentUser } = useAuth()
  const { addComment } = useInteractionContext()
  const { updatePost, posts } = useFeedContext()
  const [content, setContent] = useState('')
  const [isSubmitting, setIsSubmitting] = useState(false)

  const handleSubmit = (e) => {
    e.preventDefault()
    if (!content.trim() || isSubmitting) return

    setIsSubmitting(true)

    const post = posts.find(p => p.id === postId)
    if (post) {
      updatePost({
        id: postId,
        commentsCount: post.commentsCount + 1,
      })
    }

    addComment(postId, content.trim())
    setContent('')
    setIsSubmitting(false)
  }

  const remaining = MAX_COMMENT_LENGTH - content.length
  const isOverLimit = remaining < 0
  const isNearLimit = remaining <= 20

  return (
    <form
      onSubmit={handleSubmit}
      className="flex gap-3 px-4 py-3"
      onClick={(e) => e.stopPropagation()}
    >
      <Avatar
        src={currentUser?.avatar}
        alt={currentUser?.displayName}
        size="sm"
        className="shrink-0 mt-1"
      />
      <div className="flex-1 flex flex-col gap-2">
        <div className="flex items-center gap-2 bg-surface-elevated
                        rounded-xl px-3 py-2 border border-surface-border
                        focus-within:border-primary/50 transition-colors duration-200">
          <input
            type="text"
            value={content}
            onChange={(e) => setContent(e.target.value)}
            placeholder="Write a comment..."
            maxLength={MAX_COMMENT_LENGTH + 10}
            className="flex-1 bg-transparent text-body-sm text-text-primary
                       placeholder:text-text-muted outline-none"
          />
          {content.trim() && (
            <div className="flex items-center gap-2 shrink-0">
              {isNearLimit && (
                <span className={`text-caption font-medium ${
                  isOverLimit ? 'text-red-400' : 'text-accent-amber'
                }`}>
                  {remaining}
                </span>
              )}
              <button
                type="submit"
                disabled={!content.trim() || isOverLimit}
                className="w-7 h-7 flex items-center justify-center
                           bg-primary hover:bg-primary-dark rounded-lg
                           text-white transition-all duration-200
                           disabled:opacity-50 disabled:cursor-not-allowed
                           hover:scale-105 active:scale-95"
              >
                <Send className="w-3.5 h-3.5" strokeWidth={2} />
              </button>
            </div>
          )}
        </div>
      </div>
    </form>
  )
}

export default CommentInput