import React from 'react'

const variants = {
  default: 'bg-surface-elevated text-text-secondary',
  primary: 'bg-primary/20 text-primary border border-primary/30',
  pink: 'bg-accent-pink/20 text-accent-pink border border-accent-pink/30',
  green: 'bg-accent-green/20 text-accent-green border border-accent-green/30',
  amber: 'bg-accent-amber/20 text-accent-amber border border-accent-amber/30',
}

const Badge = ({ children, variant = 'default', className = '' }) => {
  return (
    <span
      className={`
        inline-flex items-center px-2 py-0.5 rounded-full text-caption font-medium
        ${variants[variant]} ${className}
      `}
    >
      {children}
    </span>
  )
}

export default Badge