import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import PostHeader from './PostHeader'
import PostActions from './PostActions'
import CommentSection from '../comments/CommentSection'
import { useFeedContext } from '../../context/FeedContext'

const PostCard = ({ post }) => {
  const navigate = useNavigate()
  const { getPostWithAuthor } = useFeedContext()
  const [showComments, setShowComments] = useState(false)

  const postWithAuthor = getPostWithAuthor(post)
  const { author } = postWithAuthor

  const handleCardClick = () => {
    navigate(`/post/${post.id}`)
  }

  const handleCommentClick = () => {
    setShowComments(!showComments)
  }

  return (
    <article
      className="post-card border-b border-surface-border cursor-pointer"
      onClick={handleCardClick}
    >
      <div className="px-4 pt-4 pb-3">
        {/* POST HEADER */}
        <PostHeader post={post} author={author} />

        {/* POST CONTENT */}
        <div className="mt-3 ml-14">
          <p className="text-body text-text-primary leading-relaxed whitespace-pre-wrap">
            {post.content}
          </p>

          {/* TAGS */}
          {post.tags && post.tags.length > 0 && (
            <div className="flex flex-wrap gap-1.5 mt-2.5">
              {post.tags.map(tag => (
                <span
                  key={tag}
                  onClick={(e) => e.stopPropagation()}
                  className="text-body-sm text-primary hover:text-primary-light
                             hover:underline cursor-pointer transition-colors duration-200"
                >
                  #{tag}
                </span>
              ))}
            </div>
          )}

          {/* POST ACTIONS */}
          <div className="mt-3" onClick={(e) => e.stopPropagation()}>
            <PostActions
              post={post}
              onCommentClick={handleCommentClick}
            />
          </div>
        </div>
      </div>

      {/* COMMENT SECTION */}
      {showComments && (
        <div
          className="border-t border-surface-border bg-surface-base/50"
          onClick={(e) => e.stopPropagation()}
        >
          <CommentSection postId={post.id} />
        </div>
      )}
    </article>
  )
}

export default PostCard