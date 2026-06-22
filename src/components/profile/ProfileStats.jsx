import React from 'react'
import { formatCount } from '../../utils/truncateText'

const StatItem = ({ label, value }) => (
  <div className="flex flex-col items-center gap-0.5">
    <span className="text-heading font-bold text-text-primary">
      {formatCount(value)}
    </span>
    <span className="text-body-sm text-text-muted">
      {label}
    </span>
  </div>
)

const ProfileStats = ({ user }) => {
  return (
    <div className="flex items-center justify-around py-4
                    border-y border-surface-border">
      <StatItem
        label="Posts"
        value={user?.postsCount || 0}
      />
      <div className="w-px h-8 bg-surface-border" />
      <StatItem
        label="Followers"
        value={user?.followersCount || 0}
      />
      <div className="w-px h-8 bg-surface-border" />
      <StatItem
        label="Following"
        value={user?.followingCount || 0}
      />
    </div>
  )
}

export default ProfileStats