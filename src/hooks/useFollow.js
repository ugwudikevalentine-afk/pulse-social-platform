import { useUserContext } from '../context/UserContext'

const useFollow = (userId) => {
  const { followUser, unfollowUser, isFollowing } = useUserContext()

  const following = isFollowing(userId)

  const toggleFollow = () => {
    if (following) {
      unfollowUser(userId)
    } else {
      followUser(userId)
    }
  }

  return { following, toggleFollow }
}

export default useFollow