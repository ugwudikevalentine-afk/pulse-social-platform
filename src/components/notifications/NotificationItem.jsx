import React from 'react'
import { useNavigate } from 'react-router-dom'
import { Heart, MessageCircle, UserPlus, Repeat2 } from 'lucide-react'
import Avatar from '../ui/Avatar'
import { useUserContext } from '../../context/UserContext'
import { useNotificationContext } from '../../context/NotificationContext'
import { formatRelativeTime } from '../../utils/formatTime'
import { MOCK_USERS } from '../../data/mockUsers'

const iconMap = {
  like: { icon: Heart, color: 'text-accent-pink', bg: 'bg-accent-pink/10' },
  comment: { icon: MessageCircle, color: 'text-primary', bg: 'bg-primary/10' },
  follow: { icon: UserPlus, color: 'text-accent-green', bg: 'bg-accent-green/10' },
  repost: { icon: Repeat2, color: 'text-accent-amber', bg: 'bg-accent-amber/10' },
}

const NotificationItem = ({ notification }) => {
  const navigate = useNavigate()
  const { markAsRead } = useNotificationContext()

  const actor = MOCK_USERS.find(u => u.id === notification.actorId)

  const { icon: Icon, color, bg } = iconMap[notification.type] || iconMap.like

  const handleClick = () => {
    markAsRead(notification.id)
    if (notification.type === 'follow') {
      navigate(`/profile/${actor?.username}`)
    } else {
      navigate(`/post/${notification.targetId}`)
    }
  }

  return (
    <div
      className={`flex items-start gap-3 px-4 py-4 cursor-pointer
                  transition-colors duration-200 hover:bg-surface-elevated
                  border-b border-surface-border relative
                  ${!notification.isRead ? 'bg-primary/5' : ''}`}
      onClick={handleClick}
    >
      {/* Unread indicator */}
      {!notification.isRead && (
        <div className="absolute left-1.5 top-1/2 -translate-y-1/2
                        w-1.5 h-1.5 rounded-full bg-primary" />
      )}

      {/* Avatar + icon overlay */}
      <div className="relative shrink-0">
        <Avatar
          src={actor?.avatar}
          alt={actor?.displayName}
          size="md"
        />
        <div className={`absolute -bottom-1 -right-1 w-5 h-5 rounded-full
                         flex items-center justify-center ${bg} border
                         border-surface-base`}>
          <Icon className={`w-3 h-3 ${color}`} strokeWidth={2.5} />
        </div>
      </div>

      {/* Content */}
      <div className="flex-1 min-w-0">
        <p className="text-body-sm text-text-primary leading-snug">
          <span className="font-semibold">{actor?.displayName}</span>
          {' '}
          <span className="text-text-secondary">{notification.message}</span>
        </p>
        <p className="text-caption text-text-muted mt-1">
          {formatRelativeTime(notification.createdAt)}
        </p>
      </div>
    </div>
  )
}

export default NotificationItem