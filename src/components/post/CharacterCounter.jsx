import React from 'react'
import { MAX_POST_LENGTH } from '../../utils/constants'

const CharacterCounter = ({ contentLength }) => {
  const remaining = MAX_POST_LENGTH - contentLength
  const percentage = (contentLength / MAX_POST_LENGTH) * 100

  const isOverLimit = remaining < 0
  const isNearLimit = remaining <= 20
  const showCounter = contentLength > 0

  if (!showCounter) return null

  const radius = 10
  const circumference = 2 * Math.PI * radius
  const strokeDashoffset = circumference - (Math.min(percentage, 100) / 100) * circumference

  return (
    <div className="flex items-center gap-2">
      {/* Circular progress */}
      <div className="relative w-8 h-8">
        <svg className="w-8 h-8 -rotate-90" viewBox="0 0 24 24">
          {/* Background circle */}
          <circle
            cx="12"
            cy="12"
            r={radius}
            fill="none"
            stroke="#2E2E35"
            strokeWidth="2"
          />
          {/* Progress circle */}
          <circle
            cx="12"
            cy="12"
            r={radius}
            fill="none"
            stroke={isOverLimit ? '#ef4444' : isNearLimit ? '#F59E0B' : '#6C63FF'}
            strokeWidth="2"
            strokeLinecap="round"
            strokeDasharray={circumference}
            strokeDashoffset={strokeDashoffset}
            className="transition-all duration-200"
          />
        </svg>
        {/* Counter text inside circle */}
        {isNearLimit && (
          <span className={`absolute inset-0 flex items-center justify-center
                            text-[9px] font-bold ${
            isOverLimit ? 'text-red-400' : 'text-accent-amber'
          }`}>
            {Math.abs(remaining)}
          </span>
        )}
      </div>
    </div>
  )
}

export default CharacterCounter