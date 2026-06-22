import React from 'react'
import { Bell, CheckCheck } from 'lucide-react'
import NotificationItem from '../components/notifications/NotificationItem'
import EmptyState from '../components/ui/EmptyState'
import { useNotificationContext } from '../context/NotificationContext'

const NotificationsPage = () => {
  const { notifications, unreadCount, markAllAsRead } = useNotificationContext()

  return (
    <div className="flex flex-col min-h-screen pb-20 md:pb-0">

      {/* PAGE HEADER */}
      <div className="sticky top-0 z-10 glass border-b border-surface-border">
        <div className="flex items-center justify-between px-4 py-3.5">
          <div className="flex items-center gap-2">
            <Bell className="w-5 h-5 text-primary" strokeWidth={2} />
            <h1 className="text-body font-bold text-text-primary">
              Notifications
            </h1>
            {unreadCount > 0 && (
              <span className="px-2 py-0.5 bg-primary/20 text-primary
                               text-caption font-bold rounded-full">
                {unreadCount} new
              </span>
            )}
          </div>

          {/* Mark all read */}
          {unreadCount > 0 && (
            <button
              onClick={markAllAsRead}
              className="flex items-center gap-1.5 text-body-sm text-primary
                         hover:text-primary-light font-medium transition-colors
                         duration-200"
            >
              <CheckCheck className="w-4 h-4" strokeWidth={2} />
              <span>Mark all read</span>
            </button>
          )}
        </div>

        {/* TABS */}
        <div className="flex border-b border-surface-border">
          <button className="flex-1 py-3 text-body-sm font-semibold
                             text-text-primary border-b-2 border-primary
                             transition-colors duration-200">
            All
          </button>
          <button className="flex-1 py-3 text-body-sm font-medium
                             text-text-muted hover:text-text-secondary
                             hover:bg-surface-elevated transition-colors duration-200">
            Mentions
          </button>
        </div>
      </div>

      {/* NOTIFICATIONS LIST */}
      {notifications.length === 0 ? (
        <EmptyState
          icon={Bell}
          title="No notifications yet"
          description="When someone likes, comments, or follows you, you will see it here."
        />
      ) : (
        <div className="flex flex-col animate-fade-in">
          {notifications.map((notification) => (
            <NotificationItem
              key={notification.id}
              notification={notification}
            />
          ))}
        </div>
      )}
    </div>
  )
}

export default NotificationsPage