import React from 'react'
import Spinner from './Spinner'

const variants = {
  primary: `bg-primary hover:bg-primary-dark text-white shadow-hover
             hover:shadow-glow`,
  secondary: `bg-surface-elevated hover:bg-surface-border text-text-primary`,
  outline: `border border-surface-border hover:border-primary/50
             text-text-secondary hover:text-text-primary bg-transparent`,
  ghost: `bg-transparent hover:bg-surface-elevated text-text-secondary
          hover:text-text-primary`,
  danger: `bg-red-500/10 hover:bg-red-500/20 text-red-400 border border-red-500/20`,
  accent: `bg-accent-pink/10 hover:bg-accent-pink/20 text-accent-pink border border-accent-pink/20`,
}

const sizes = {
  xs: 'px-2.5 py-1 text-caption rounded-md',
  sm: 'px-3.5 py-1.5 text-body-sm rounded-lg',
  md: 'px-5 py-2.5 text-body rounded-xl',
  lg: 'px-7 py-3.5 text-body-lg rounded-xl',
}

const Button = ({
  children,
  variant = 'primary',
  size = 'md',
  isLoading = false,
  disabled = false,
  fullWidth = false,
  onClick,
  type = 'button',
  className = '',
  icon: Icon,
}) => {
  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled || isLoading}
      className={`
        inline-flex items-center justify-center gap-2 font-semibold
        transition-all duration-200
        hover:scale-[1.02] active:scale-[0.98]
        disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:scale-100
        ${variants[variant]}
        ${sizes[size]}
        ${fullWidth ? 'w-full' : ''}
        ${className}
      `}
    >
      {isLoading ? (
        <Spinner size="sm" />
      ) : (
        <>
          {Icon && <Icon className="w-4 h-4" strokeWidth={2} />}
          {children}
        </>
      )}
    </button>
  )
}

export default Button