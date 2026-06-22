import React from 'react'
import { NavLink, useNavigate } from 'react-router-dom'
import {
  Home, Compass, Bell, User, Zap,
  PenSquare, Settings
} from 'lucide-react'
import { useAuth } from '../../context/AuthContext'
import { useNotificationContext } from '../../context/NotificationContext'
import { APP_NAME } from '../../utils/constants'
import Avatar from '../ui/Avatar'

const NAV_ITEMS = [
  { label: 'Home', path: '/feed', icon: Home },
  { label: 'Explore', path: '/explore', icon: Compass },
  { label: 'Notifications', path: '/notifications', icon: Bell },
  { label: 'Profile', path: '/profile', icon: User },
]

const LeftSidebar = ({ onCreatePost }) => {
  const { currentUser } = useAuth()
  const { unreadCount } = useNotificationContext()
  const navigate = useNavigate()

  return (
    <div className="flex flex-col h-full py-6 px-4 gap-2">
      {/* LOGO */}
      <div
        className="flex items-center gap-2.5 px-3 mb-4 cursor-pointer"
        onClick={() => navigate('/feed')}
      >
        <div className="w-9 h-9 logo-gradient rounded-xl flex items-center justify-center shadow-glow">
          <Zap className="w-5 h-5 text-white" strokeWidth={2.5} />
        </div>
        <span className="text-heading font-bold gradient-text">{APP_NAME}</span>
      </div>

      {/* NAV ITEMS */}
      <nav className="flex flex-col gap-1 flex-1">
        {NAV_ITEMS.map(({ label, path, icon: Icon }) => (
          <NavLink
            key={path}
            to={path}
            className={({ isActive }) =>
              `nav-item ${isActive ? 'active' : ''}`
            }
          >
            <div className="relative">
              <Icon className="w-5 h-5" strokeWidth={1.75} />
              {label === 'Notifications' && unreadCount > 0 && (
                <span className="absolute -top-1.5 -right-1.5 w-4 h-4 bg-accent-pink
                                 rounded-full flex items-center justify-center
                                 text-[9px] font-bold text-white">
                  {unreadCount > 9 ? '9+' : unreadCount}
                </span>
              )}
            </div>
            <span>{label}</span>
          </NavLink>
        ))}

        {/* CREATE POST BUTTON */}
        <button
          onClick={onCreatePost}
          className="mt-4 w-full flex items-center justify-center gap-2
                     bg-primary hover:bg-primary-dark text-white font-semibold
                     py-3 px-4 rounded-xl transition-all duration-200
                     shadow-hover hover:shadow-glow hover:scale-[1.02] active:scale-[0.98]"
        >
          <PenSquare className="w-4 h-4" strokeWidth={2} />
          <span>New Post</span>
        </button>
      </nav>

      {/* USER PROFILE FOOTER */}
      <div className="mt-auto">
        <div
          className="flex items-center gap-3 px-3 py-3 rounded-xl
                     hover:bg-surface-elevated cursor-pointer transition-colors duration-200"
          onClick={() => navigate('/profile')}
        >
          <Avatar
            src={currentUser?.avatar}
            alt={currentUser?.displayName}
            size="sm"
            isVerified={currentUser?.isVerified}
          />
          <div className="flex-1 min-w-0">
            <p className="text-body-sm font-semibold text-text-primary truncate">
              {currentUser?.displayName}
            </p>
            <p className="text-caption text-text-muted truncate">
              @{currentUser?.username}
            </p>
          </div>
          <Settings className="w-4 h-4 text-text-muted shrink-0" strokeWidth={1.75} />
        </div>
      </div>
    </div>
  )
}

export default LeftSidebar