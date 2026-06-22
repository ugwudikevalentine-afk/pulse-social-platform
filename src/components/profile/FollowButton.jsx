import React, { useState } from 'react'
import { UserPlus, UserCheck, UserMinus } from 'lucide-react'
import { useUserContext } from '../../context/UserContext'

const FollowButton = ({ userId, size = 'md' }) => {
  const { followUser, unfollowUser, isFollowing } = useUserContext()
  const [isHovering, setIsHovering] = useState(false)

  const following = isFollowing(userId)

  const handleClick = (e) => {
    e.stopPropagation()
    if (following) {
      unfollowUser(userId)
    } else {
      followUser(userId)
    }
  }

  const sizes = {
    sm: 'px-3 py-1 text-caption rounded-lg',
    md: 'px-4 py-1.5 text-body-sm rounded-xl',
    lg: 'px-6 py-2.5 text-body rounded-xl',
  }

  if (following) {
    return (
      <button
        onClick={handleClick}
        onMouseEnter={() => setIsHovering(true)}
        onMouseLeave={() => setIsHovering(false)}
        className={`
          flex items-center gap-1.5 font-semibold
          transition-all duration-200
          hover:scale-[1.02] active:scale-[0.98]
          ${sizes[size]}
          ${isHovering
            ? 'bg-red-500/10 text-red-400 border border-red-500/30'
            : 'bg-surface-elevated text-text-primary border border-surface-border'
          }
        `}
      >
        {isHovering ? (
          <>
            <UserMinus className="w-3.5 h-3.5" strokeWidth={2} />
            <span>Unfollow</span>
          </>
        ) : (
          <>
            <UserCheck className="w-3.5 h-3.5" strokeWidth={2} />
            <span>Following</span>
          </>
        )}
      </button>
    )
  }

  return (
    <button
      onClick={handleClick}
      className={`
        flex items-center gap-1.5 font-semibold
        bg-primary hover:bg-primary-dark text-white
        shadow-hover hover:shadow-glow
        transition-all duration-200
        hover:scale-[1.02] active:scale-[0.98]
        ${sizes[size]}
      `}
    >
      <UserPlus className="w-3.5 h-3.5" strokeWidth={2} />
      <span>Follow</span>
    </button>
  )
}

export default FollowButton