import React from 'react'
import { useNavigate } from 'react-router-dom'
import Avatar from '../ui/Avatar'

const UserAvatar = ({ user, size = 'md', showName = false, showUsername = false }) => {
  const navigate = useNavigate()

  const handleClick = (e) => {
    e.stopPropagation()
    navigate(`/profile/${user?.username}`)
  }

  return (
    <div
      className="flex items-center gap-2.5 cursor-pointer group"
      onClick={handleClick}
    >
      <Avatar
        src={user?.avatar}
        alt={user?.displayName}
        size={size}
        isVerified={user?.isVerified}
      />
      {(showName || showUsername) && (
        <div className="flex flex-col min-w-0">
          {showName && (
            <span className="text-body-sm font-semibold text-text-primary
                             group-hover:text-primary transition-colors duration-200 truncate">
              {user?.displayName}
            </span>
          )}
          {showUsername && (
            <span className="text-caption text-text-muted truncate">
              @{user?.username}
            </span>
          )}
        </div>
      )}
    </div>
  )
}

export default UserAvatar