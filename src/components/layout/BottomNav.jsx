import React from 'react'
import { NavLink } from 'react-router-dom'
import { Home, Compass, Bell, User, PenSquare } from 'lucide-react'
import { useNotificationContext } from '../../context/NotificationContext'

const BottomNav = ({ onCreatePost }) => {
  const { unreadCount } = useNotificationContext()

  const navItems = [
    { label: 'Home', path: '/feed', icon: Home },
    { label: 'Explore', path: '/explore', icon: Compass },
    { label: 'Notifications', path: '/notifications', icon: Bell, badge: unreadCount },
    { label: 'Profile', path: '/profile', icon: User },
  ]

  return (
    <nav className="md:hidden fixed bottom-0 left-0 right-0 z-50 glass border-t border-surface-border">
      <div className="flex items-center justify-around px-2 py-2">

        {/* FIRST TWO NAV ITEMS */}
        {navItems.slice(0, 2).map(({ label, path, icon: Icon }) => (
          <NavLink
            key={path}
            to={path}
            className={({ isActive }) =>
              `flex flex-col items-center gap-1 px-4 py-2 rounded-xl
               transition-all duration-200 ${
                isActive ? 'text-primary' : 'text-text-muted'
              }`
            }
          >
            <Icon className="w-6 h-6" strokeWidth={1.75} />
            <span className="text-[10px] font-medium">{label}</span>
          </NavLink>
        ))}

        {/* CENTER CREATE BUTTON */}
        <button
          onClick={onCreatePost}
          className="flex flex-col items-center gap-1 px-4 py-1"
        >
          <div className="w-12 h-12 logo-gradient rounded-xl flex items-center
                          justify-center shadow-hover -mt-4 transition-transform
                          duration-200 hover:scale-110 active:scale-95">
            <PenSquare className="w-5 h-5 text-white" strokeWidth={2} />
          </div>
        </button>

        {/* LAST TWO NAV ITEMS */}
        {navItems.slice(2).map(({ label, path, icon: Icon, badge }) => (
          <NavLink
            key={path}
            to={path}
            className={({ isActive }) =>
              `flex flex-col items-center gap-1 px-4 py-2 rounded-xl
               transition-all duration-200 relative ${
                isActive ? 'text-primary' : 'text-text-muted'
              }`
            }
          >
            <div className="relative">
              <Icon className="w-6 h-6" strokeWidth={1.75} />
              {badge > 0 && (
                <span className="absolute -top-1.5 -right-1.5 w-4 h-4 bg-accent-pink
                                 rounded-full flex items-center justify-center
                                 text-[9px] font-bold text-white">
                  {badge > 9 ? '9+' : badge}
                </span>
              )}
            </div>
            <span className="text-[10px] font-medium">{label}</span>
          </NavLink>
        ))}

      </div>
    </nav>
  )
}

export default BottomNav