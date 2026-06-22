import React from 'react'
import CommentCard from './CommentCard'
import CommentInput from './CommentInput'
import { useInteractionContext } from '../../context/InteractionContext'

const CommentSection = ({ postId }) => {
  const { getComments } = useInteractionContext()
  const comments = getComments(postId)

  return (
    <div className="flex flex-col">
      {/* Comment Input */}
      <CommentInput postId={postId} />

      {/* Comments List */}
      {comments.length > 0 && (
        <div className="border-t border-surface-border divide-y divide-surface-border">
          {comments.map(comment => (
            <CommentCard
              key={comment.id}
              comment={comment}
              postId={postId}
            />
          ))}
        </div>
      )}

      {/* Empty state */}
      {comments.length === 0 && (
        <div className="px-4 py-6 text-center">
          <p className="text-body-sm text-text-muted">
            No comments yet. Be the first to comment!
          </p>
        </div>
      )}
    </div>
  )
}

export default CommentSection