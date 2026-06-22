import React from 'react'
import { Heart } from 'lucide-react'
import Avatar from '../ui/Avatar'
import { useUserContext } from '../../context/UserContext'
import { useAuth } from '../../context/AuthContext'
import { useInteractionContext } from '../../context/InteractionContext'
import { formatRelativeTime } from '../../utils/formatTime'
import { formatCount } from '../../utils/truncateText'
import { MOCK_CURRENT_USER } from '../../data/mockUsers'

const CommentCard = ({ comment, postId }) => {
  const { getUserById } = useUserContext()
  const { currentUser } = useAuth()
  const { toggleCommentLike } = useInteractionContext()

  const author = comment.authorId === 'user-current'
    ? MOCK_CURRENT_USER
    : getUserById(comment.authorId)

  const handleLike = (e) => {
    e.stopPropagation()
    toggleCommentLike(postId, comment.id)
  }

  return (
    <div className="flex gap-3 px-4 py-3 hover:bg-surface-elevated/30
                    transition-colors duration-200">
      {/* Avatar */}
      <Avatar
        src={author?.avatar}
        alt={author?.displayName}
        size="sm"
        className="shrink-0 mt-0.5"
      />

      {/* Content */}
      <div className="flex-1 min-w-0">
        <div className="flex items-center gap-1.5 flex-wrap mb-1">
          <span className="text-body-sm font-semibold text-text-primary">
            {author?.displayName}
          </span>
          <span className="text-caption text-text-muted">
            @{author?.username}
          </span>
          <span className="text-caption text-text-muted">·</span>
          <span className="text-caption text-text-muted">
            {formatRelativeTime(comment.createdAt)}
          </span>
        </div>

        <p className="text-body-sm text-text-primary leading-relaxed">
          {comment.content}
        </p>

        {/* Like action */}
        <button
          onClick={handleLike}
          className={`flex items-center gap-1 mt-2 text-caption font-medium
                      transition-all duration-200 hover:scale-105 active:scale-95
                      ${comment.isLiked ? 'text-accent-pink' : 'text-text-muted hover:text-accent-pink'}`}
        >
          <Heart
            className={`w-3.5 h-3.5 ${comment.isLiked ? 'fill-accent-pink' : ''}`}
            strokeWidth={comment.isLiked ? 0 : 1.75}
          />
          {comment.likesCount > 0 && (
            <span>{formatCount(comment.likesCount)}</span>
          )}
        </button>
      </div>
    </div>
  )
}

export default CommentCard