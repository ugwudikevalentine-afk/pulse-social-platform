import { useInteractionContext } from '../context/InteractionContext'
import { useFeedContext } from '../context/FeedContext'

const useLike = (post) => {
  const { toggleLike, isLiked } = useInteractionContext()
  const { updatePost } = useFeedContext()

  const liked = isLiked(post?.id)

  const togglePostLike = () => {
    if (!post) return
    toggleLike(post.id)
    updatePost({
      id: post.id,
      likesCount: liked ? post.likesCount - 1 : post.likesCount + 1,
    })
  }

  return { liked, togglePostLike }
}

export default useLike