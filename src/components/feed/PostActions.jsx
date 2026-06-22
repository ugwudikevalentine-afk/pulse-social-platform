import React from 'react'
import { Heart, MessageCircle, Repeat2, Bookmark, Share } from 'lucide-react'
import { useInteractionContext } from '../../context/InteractionContext'
import { useFeedContext } from '../../context/FeedContext'
import { formatCount } from '../../utils/truncateText'

const PostActions = ({ post, onCommentClick }) => {
  const { toggleLike, toggleBookmark, isLiked, isBookmarked } = useInteractionContext()
  const { updatePost } = useFeedContext()

  const liked = isLiked(post.id)
  const bookmarked = isBookmarked(post.id)

  const handleLike = (e) => {
    e.stopPropagation()
    toggleLike(post.id)
    updatePost({
      id: post.id,
      likesCount: liked ? post.likesCount - 1 : post.likesCount + 1,
    })
  }

  const handleBookmark = (e) => {
    e.stopPropagation()
    toggleBookmark(post.id)
  }

  const handleComment = (e) => {
    e.stopPropagation()
    if (onCommentClick) onCommentClick()
  }

  const handleRepost = (e) => {
    e.stopPropagation()
  }

  const handleShare = (e) => {
    e.stopPropagation()
  }

  return (
    <div className="flex items-center justify-between pt-1">
      <div className="flex items-center gap-1">

        {/* LIKE BUTTON */}
        <button
          onClick={handleLike}
          className={`action-btn group ${
            liked
              ? 'text-accent-pink'
              : 'hover:text-accent-pink'
          }`}
        >
          <Heart
            className={`w-4 h-4 transition-transform duration-200
                        group-hover:scale-110 ${
              liked ? 'fill-accent-pink' : ''
            }`}
            strokeWidth={liked ? 0 : 1.75}
          />
          <span className={liked ? 'text-accent-pink' : ''}>
            {formatCount(post.likesCount)}
          </span>
        </button>

        {/* COMMENT BUTTON */}
        <button
          onClick={handleComment}
          className="action-btn hover:text-primary"
        >
          <MessageCircle className="w-4 h-4" strokeWidth={1.75} />
          <span>{formatCount(post.commentsCount)}</span>
        </button>

        {/* REPOST BUTTON */}
        <button
          onClick={handleRepost}
          className="action-btn hover:text-accent-green"
        >
          <Repeat2 className="w-4 h-4" strokeWidth={1.75} />
          <span>{formatCount(post.repostsCount)}</span>
        </button>

      </div>

      <div className="flex items-center gap-1">
        {/* BOOKMARK BUTTON */}
        <button
          onClick={handleBookmark}
          className={`action-btn ${
            bookmarked
              ? 'text-primary'
              : 'hover:text-primary'
          }`}
        >
          <Bookmark
            className={`w-4 h-4 transition-transform duration-200
                        hover:scale-110 ${
              bookmarked ? 'fill-primary' : ''
            }`}
            strokeWidth={bookmarked ? 0 : 1.75}
          />
        </button>

        {/* SHARE BUTTON */}
        <button
          onClick={handleShare}
          className="action-btn hover:text-primary"
        >
          <Share className="w-4 h-4" strokeWidth={1.75} />
        </button>
      </div>
    </div>
  )
}

export default PostActions