import React from 'react'
import { MapPin, Link2, Calendar } from 'lucide-react'
import Avatar from '../ui/Avatar'
import FollowButton from './FollowButton'
import ProfileStats from './ProfileStats'
import { useAuth } from '../../context/AuthContext'
import { formatJoinDate } from '../../utils/formatTime'

const ProfileHeader = ({ user }) => {
  const { currentUser } = useAuth()
  const isOwnProfile = currentUser?.id === user?.id

  return (
    <div className="flex flex-col">
      {/* BANNER */}
      <div className="h-32 lg:h-40 bg-gradient-to-br from-primary/40
                      via-accent-pink/20 to-surface-elevated relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br
                        from-primary/20 to-accent-pink/10" />
        {/* Decorative circles */}
        <div className="absolute -top-8 -right-8 w-32 h-32 rounded-full
                        bg-primary/10 blur-2xl" />
        <div className="absolute -bottom-4 left-16 w-24 h-24 rounded-full
                        bg-accent-pink/10 blur-2xl" />
      </div>

      {/* AVATAR + ACTIONS */}
      <div className="px-4 pb-4">
        <div className="flex items-end justify-between -mt-8 mb-4">
          {/* Avatar */}
          <div className="ring-4 ring-surface-base rounded-full">
            <Avatar
              src={user?.avatar}
              alt={user?.displayName}
              size="2xl"
              isVerified={user?.isVerified}
            />
          </div>

          {/* Action buttons */}
          <div className="flex items-center gap-2 mb-1">
            {isOwnProfile ? (
              <button
                className="px-4 py-1.5 text-body-sm font-semibold
                           border border-surface-border text-text-primary
                           rounded-xl hover:bg-surface-elevated
                           transition-all duration-200
                           hover:scale-[1.02] active:scale-[0.98]"
              >
                Edit Profile
              </button>
            ) : (
              <FollowButton userId={user?.id} size="md" />
            )}
          </div>
        </div>

        {/* NAME + USERNAME */}
        <div className="mb-3">
          <h1 className="text-heading font-bold text-text-primary">
            {user?.displayName}
          </h1>
          <p className="text-body-sm text-text-muted">
            @{user?.username}
          </p>
        </div>

        {/* BIO */}
        {user?.bio && (
          <p className="text-body text-text-secondary leading-relaxed mb-3">
            {user?.bio}
          </p>
        )}

        {/* META INFO */}
        <div className="flex flex-wrap items-center gap-3 text-body-sm
                        text-text-muted mb-1">
          {user?.location && (
            <div className="flex items-center gap-1.5">
              <MapPin className="w-3.5 h-3.5" strokeWidth={1.75} />
              <span>{user?.location}</span>
            </div>
          )}
          {user?.website && (
            <a
              href={user?.website}
              target="_blank"
              rel="noopener noreferrer"
              onClick={(e) => e.stopPropagation()}
              className="flex items-center gap-1.5 text-primary
                         hover:text-primary-light transition-colors duration-200"
            >
              <Link2 className="w-3.5 h-3.5" strokeWidth={1.75} />
              <span className="hover:underline truncate max-w-[200px]">
                {user?.website?.replace('https://', '')}
              </span>
            </a>
          )}
          {user?.joinedAt && (
            <div className="flex items-center gap-1.5">
              <Calendar className="w-3.5 h-3.5" strokeWidth={1.75} />
              <span>Joined {formatJoinDate(user?.joinedAt)}</span>
            </div>
          )}
        </div>
      </div>

      {/* STATS */}
      <ProfileStats user={user} />
    </div>
  )
}

export default ProfileHeader