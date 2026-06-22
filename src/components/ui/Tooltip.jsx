import React, { useState } from 'react'

const Tooltip = ({ children, content, position = 'top' }) => {
  const [isVisible, setIsVisible] = useState(false)

  const positionClasses = {
    top: 'bottom-full left-1/2 -translate-x-1/2 mb-2',
    bottom: 'top-full left-1/2 -translate-x-1/2 mt-2',
    left: 'right-full top-1/2 -translate-y-1/2 mr-2',
    right: 'left-full top-1/2 -translate-y-1/2 ml-2',
  }

  return (
    <div
      className="relative inline-flex"
      onMouseEnter={() => setIsVisible(true)}
      onMouseLeave={() => setIsVisible(false)}
    >
      {children}
      {isVisible && (
        <div
          className={`
            absolute ${positionClasses[position]} z-50
            px-2.5 py-1 bg-surface-elevated border border-surface-border
            text-text-primary text-caption rounded-lg shadow-modal
            whitespace-nowrap pointer-events-none animate-fade-in
          `}
        >
          {content}
        </div>
      )}
    </div>
  )
}

export default Tooltip