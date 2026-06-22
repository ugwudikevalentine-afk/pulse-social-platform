import React from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { ArrowLeft, FileText } from 'lucide-react'
import PostHeader from '../components/feed/PostHeader'
import PostActions from '../components/feed/PostActions'
import CommentSection from '../components/comments/CommentSection'
import EmptyState from '../components/ui/EmptyState'
import Avatar from '../components/ui/Avatar'
import { useFeedContext } from '../context/FeedContext'
import { formatFullDate } from '../utils/formatTime'

const PostDetailPage = () => {
  const { id } = useParams()
  const navigate = useNavigate()
  const { posts, getPostWithAuthor } = useFeedContext()

  const post = posts.find(p => p.id === id)

  if (!post) {
    return (
      <div className="flex flex-col min-h-screen">
        <div className="sticky top-0 z-10 glass border-b border-surface-border">
          <div className="flex items-center gap-3 px-4 py-3.5">
            <button
              onClick={() => navigate(-1)}
              className="w-8 h-8 flex items-center justify-center rounded-full
                         hover:bg-surface-elevated text-text-muted
                         hover:text-text-primary transition-colors duration-200"
            >
              <ArrowLeft className="w-4 h-4" />
            </button>
            <h1 className="text-body font-bold text-text-primary">
              Post
            </h1>
          </div>
        </div>
        <EmptyState
          icon={FileText}
          title="Post not found"
          description="This post may have been deleted or does not exist."
        />
      </div>
    )
  }

  const postWithAuthor = getPostWithAuthor(post)
  const { author } = postWithAuthor

  return (
    <div className="flex flex-col min-h-screen">

      {/* PAGE HEADER */}
      <div className="sticky top-0 z-10 glass border-b border-surface-border">
        <div className="flex items-center gap-3 px-4 py-3.5">
          <button
            onClick={() => navigate(-1)}
            className="w-8 h-8 flex items-center justify-center rounded-full
                       hover:bg-surface-elevated text-text-muted
                       hover:text-text-primary transition-colors duration-200"
          >
            <ArrowLeft className="w-4 h-4" />
          </button>
          <h1 className="text-body font-bold text-text-primary">
            Post
          </h1>
        </div>
      </div>

      {/* POST DETAIL */}
      <div className="px-4 pt-4 pb-3 border-b border-surface-border">

        {/* Post header */}
        <PostHeader post={post} author={author} />

        {/* Post content */}
        <div className="mt-4">
          <p className="text-body-lg text-text-primary leading-relaxed
                        whitespace-pre-wrap">
            {post.content}
          </p>

          {/* Tags */}
          {post.tags && post.tags.length > 0 && (
            <div className="flex flex-wrap gap-1.5 mt-3">
              {post.tags.map(tag => (
                <span
                  key={tag}
                  className="text-body-sm text-primary hover:text-primary-light
                             hover:underline cursor-pointer transition-colors duration-200"
                >
                  #{tag}
                </span>
              ))}
            </div>
          )}

          {/* Full date */}
          <p className="text-body-sm text-text-muted mt-4 pb-4
                        border-b border-surface-border">
            {formatFullDate(post.createdAt)}
          </p>

          {/* Engagement stats */}
          <div className="flex items-center gap-4 py-3 border-b border-surface-border">
            <div className="flex items-center gap-1.5">
              <span className="text-body font-bold text-text-primary">
                {post.likesCount.toLocaleString()}
              </span>
              <span className="text-body-sm text-text-muted">Likes</span>
            </div>
            <div className="flex items-center gap-1.5">
              <span className="text-body font-bold text-text-primary">
                {post.commentsCount.toLocaleString()}
              </span>
              <span className="text-body-sm text-text-muted">Comments</span>
            </div>
            <div className="flex items-center gap-1.5">
              <span className="text-body font-bold text-text-primary">
                {post.repostsCount.toLocaleString()}
              </span>
              <span className="text-body-sm text-text-muted">Reposts</span>
            </div>
          </div>

          {/* Post actions */}
          <div className="py-1 border-b border-surface-border">
            <PostActions post={post} />
          </div>
        </div>
      </div>

      {/* COMMENTS SECTION */}
      <CommentSection postId={post.id} />

    </div>
  )
}

export default PostDetailPage