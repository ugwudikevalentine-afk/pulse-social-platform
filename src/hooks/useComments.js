import { useInteractionContext } from '../context/InteractionContext'

const useComments = (postId) => {
  const { getComments, addComment, toggleCommentLike } = useInteractionContext()

  const comments = getComments(postId)

  const submitComment = (content) => {
    if (!content.trim()) return
    addComment(postId, content.trim())
  }

  return { comments, submitComment, toggleCommentLike }
}

export default useComments