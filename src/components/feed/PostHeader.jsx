import React from 'react'
import { useNavigate } from 'react-router-dom'
import { MoreHorizontal, Trash2 } from 'lucide-react'
import Avatar from '../ui/Avatar'
import { formatRelativeTime } from '../../utils/formatTime'
import { useAuth } from '../../context/AuthContext'
import { useFeedContext } from '../../context/FeedContext'

const PostHeader = ({ post, author }) => {
  const navigate = useNavigate()
  const { currentUser } = useAuth()
  const { deletePost } = useFeedContext()
  const [showMenu, setShowMenu] = React.useState(false)

  const isOwner = currentUser?.id === author?.id

  const handleProfileClick = (e) => {
    e.stopPropagation()
    navigate(`/profile/${author?.username}`)
  }

  const handleDelete = (e) => {
    e.stopPropagation()
    deletePost(post.id)
    setShowMenu(false)
  }

  return (
    <div className="flex items-start justify-between gap-3">
      <div className="flex items-start gap-3 flex-1 min-w-0">
        {/* Avatar */}
        <Avatar
          src={author?.avatar}
          alt={author?.displayName}
          size="md"
          isVerified={author?.isVerified}
          onClick={handleProfileClick}
          className="shrink-0 mt-0.5"
        />

        {/* Name + username + time */}
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-1.5 flex-wrap">
            <button
              onClick={handleProfileClick}
              className="text-body font-semibold text-text-primary
                         hover:underline truncate"
            >
              {author?.displayName}
            </button>
            <span className="text-body-sm text-text-muted truncate">
              @{author?.username}
            </span>
            <span className="text-text-muted text-body-sm">·</span>
            <span className="text-body-sm text-text-muted shrink-0">
              {formatRelativeTime(post?.createdAt)}
            </span>
          </div>
        </div>
      </div>

      {/* More menu */}
      <div className="relative shrink-0">
        <button
          onClick={(e) => {
            e.stopPropagation()
            setShowMenu(!showMenu)
          }}
          className="w-8 h-8 flex items-center justify-center rounded-full
                     text-text-muted hover:text-text-primary hover:bg-surface-elevated
                     transition-colors duration-200"
        >
          <MoreHorizontal className="w-4 h-4" />
        </button>

        {/* Dropdown menu */}
        {showMenu && (
          <>
            <div
              className="fixed inset-0 z-10"
              onClick={(e) => {
                e.stopPropagation()
                setShowMenu(false)
              }}
            />
            <div className="absolute right-0 top-9 z-20 w-40 bg-surface-elevated
                            border border-surface-border rounded-xl shadow-modal
                            overflow-hidden animate-scale-in">
              {isOwner && (
                <button
                  onClick={handleDelete}
                  className="w-full flex items-center gap-2.5 px-4 py-3
                             text-body-sm text-red-400 hover:bg-red-500/10
                             transition-colors duration-200"
                >
                  <Trash2 className="w-4 h-4" />
                  Delete post
                </button>
              )}
              {!isOwner && (
                <button
                  onClick={(e) => {
                    e.stopPropagation()
                    setShowMenu(false)
                  }}
                  className="w-full flex items-center gap-2.5 px-4 py-3
                             text-body-sm text-text-secondary hover:bg-surface-border
                             transition-colors duration-200"
                >
                  Report post
                </button>
              )}
            </div>
          </>
        )}
      </div>
    </div>
  )
}

export default PostHeader