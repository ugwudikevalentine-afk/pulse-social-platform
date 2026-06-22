import React, { useState } from 'react'
import { CheckCircle2 } from 'lucide-react'

const sizeMap = {
  xs: 'w-7 h-7',
  sm: 'w-9 h-9',
  md: 'w-11 h-11',
  lg: 'w-14 h-14',
  xl: 'w-20 h-20',
  '2xl': 'w-28 h-28',
}

const badgeSizeMap = {
  xs: 'w-3 h-3 -right-0.5 -bottom-0.5',
  sm: 'w-3.5 h-3.5 -right-0.5 -bottom-0.5',
  md: 'w-4 h-4 -right-0.5 -bottom-0.5',
  lg: 'w-5 h-5 -right-0.5 -bottom-0.5',
  xl: 'w-5 h-5 right-0 bottom-0',
  '2xl': 'w-6 h-6 right-0.5 bottom-0.5',
}

const Avatar = ({
  src,
  alt = 'User avatar',
  size = 'md',
  isVerified = false,
  className = '',
  onClick,
}) => {
  const [imgError, setImgError] = useState(false)

  const initials = alt
    ? alt.split(' ').map(n => n[0]).join('').toUpperCase().substring(0, 2)
    : '??'

  return (
    <div
      className={`relative inline-flex shrink-0 ${className} ${onClick ? 'cursor-pointer' : ''}`}
      onClick={onClick}
    >
      {src && !imgError ? (
        <img
          src={src}
          alt={alt}
          onError={() => setImgError(true)}
          className={`${sizeMap[size]} rounded-full object-cover bg-surface-elevated
                       ring-2 ring-surface-border`}
        />
      ) : (
        <div
          className={`${sizeMap[size]} rounded-full bg-gradient-to-br from-primary
                       to-accent-pink flex items-center justify-center
                       ring-2 ring-surface-border`}
        >
          <span className="text-white font-semibold text-xs">{initials}</span>
        </div>
      )}
      {isVerified && (
        <CheckCircle2
          className={`absolute ${badgeSizeMap[size]} text-primary bg-surface-base rounded-full`}
          strokeWidth={2.5}
        />
      )}
    </div>
  )
}

export default Avatar