import React from 'react'

const NotificationBadge = ({ count, className = '' }) => {
  if (!count || count === 0) return null

  return (
    <span
      className={`
        inline-flex items-center justify-center
        min-w-[18px] h-[18px] px-1
        bg-accent-pink text-white
        text-[10px] font-bold rounded-full
        animate-scale-in ${className}
      `}
    >
      {count > 99 ? '99+' : count}
    </span>
  )
}

export default NotificationBadge