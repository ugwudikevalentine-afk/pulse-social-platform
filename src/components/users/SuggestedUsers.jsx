import React from 'react'
import { useNavigate } from 'react-router-dom'
import { Users } from 'lucide-react'
import Avatar from '../ui/Avatar'
import FollowButton from '../profile/FollowButton'
import { useUserContext } from '../../context/UserContext'

const SuggestedUsers = () => {
  const navigate = useNavigate()
  const { suggestedUsers } = useUserContext()

  return (
    <div className="bg-surface-card rounded-xl border border-surface-border overflow-hidden">
      {/* Header */}
      <div className="flex items-center gap-2 px-4 py-3.5 border-b border-surface-border">
        <Users className="w-4 h-4 text-primary" strokeWidth={2} />
        <h3 className="text-body-sm font-semibold text-text-primary">
          Who to Follow
        </h3>
      </div>

      {/* User list */}
      <div className="divide-y divide-surface-border">
        {suggestedUsers.map((user) => (
          <div
            key={user.id}
            className="flex items-center gap-3 px-4 py-3
                       hover:bg-surface-elevated cursor-pointer
                       transition-colors duration-200"
            onClick={() => navigate(`/profile/${user.username}`)}
          >
            {/* Avatar */}
            <Avatar
              src={user.avatar}
              alt={user.displayName}
              size="sm"
              isVerified={user.isVerified}
              className="shrink-0"
            />

            {/* Info */}
            <div className="flex-1 min-w-0">
              <p className="text-body-sm font-semibold text-text-primary truncate">
                {user.displayName}
              </p>
              <p className="text-caption text-text-muted truncate">
                @{user.username}
              </p>
            </div>

            {/* Follow button */}
            <div onClick={(e) => e.stopPropagation()} className="shrink-0">
              <FollowButton userId={user.id} size="sm" />
            </div>
          </div>
        ))}
      </div>

      {/* Show more */}
      <button
        onClick={() => navigate('/explore')}
        className="w-full px-4 py-3 text-body-sm text-primary font-medium
                   hover:bg-surface-elevated transition-colors duration-200
                   text-left border-t border-surface-border"
      >
        Show more →
      </button>
    </div>
  )
}

export default SuggestedUsers