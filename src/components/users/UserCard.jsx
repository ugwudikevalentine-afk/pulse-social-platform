import React from 'react'
import { useNavigate } from 'react-router-dom'
import Avatar from '../ui/Avatar'
import FollowButton from '../profile/FollowButton'
import { formatCount } from '../../utils/truncateText'

const UserCard = ({ user, showBio = true }) => {
  const navigate = useNavigate()

  const handleClick = () => {
    navigate(`/profile/${user?.username}`)
  }

  return (
    <div
      className="flex items-start gap-3 px-4 py-3.5 hover:bg-surface-elevated
                 cursor-pointer transition-colors duration-200"
      onClick={handleClick}
    >
      {/* Avatar */}
      <Avatar
        src={user?.avatar}
        alt={user?.displayName}
        size="md"
        isVerified={user?.isVerified}
        className="shrink-0"
      />

      {/* Info */}
      <div className="flex-1 min-w-0">
        <div className="flex items-start justify-between gap-2">
          <div className="min-w-0">
            <p className="text-body-sm font-semibold text-text-primary truncate">
              {user?.displayName}
            </p>
            <p className="text-caption text-text-muted truncate">
              @{user?.username}
            </p>
          </div>

          {/* Follow button */}
          <div onClick={(e) => e.stopPropagation()} className="shrink-0">
            <FollowButton userId={user?.id} size="sm" />
          </div>
        </div>

        {/* Bio */}
        {showBio && user?.bio && (
          <p className="text-body-sm text-text-secondary mt-1.5 line-clamp-2">
            {user?.bio}
          </p>
        )}

        {/* Stats */}
        <div className="flex items-center gap-3 mt-2">
          <span className="text-caption text-text-muted">
            <span className="font-semibold text-text-secondary">
              {formatCount(user?.followersCount)}
            </span>
            {' '}followers
          </span>
          <span className="text-caption text-text-muted">
            <span className="font-semibold text-text-secondary">
              {formatCount(user?.postsCount)}
            </span>
            {' '}posts
          </span>
        </div>
      </div>
    </div>
  )
}

export default UserCard