import React from 'react'

const PostSkeleton = () => {
  return (
    <div className="px-4 py-4 border-b border-surface-border animate-pulse">
      <div className="flex gap-3">
        {/* Avatar skeleton */}
        <div className="w-11 h-11 rounded-full bg-surface-elevated shrink-0" />

        <div className="flex-1 space-y-3">
          {/* Name + time skeleton */}
          <div className="flex items-center gap-2">
            <div className="h-3.5 w-28 bg-surface-elevated rounded-full" />
            <div className="h-3 w-16 bg-surface-elevated rounded-full" />
          </div>

          {/* Content skeleton */}
          <div className="space-y-2">
            <div className="h-3.5 w-full bg-surface-elevated rounded-full" />
            <div className="h-3.5 w-5/6 bg-surface-elevated rounded-full" />
            <div className="h-3.5 w-4/6 bg-surface-elevated rounded-full" />
          </div>

          {/* Actions skeleton */}
          <div className="flex items-center gap-6 pt-1">
            <div className="h-3 w-12 bg-surface-elevated rounded-full" />
            <div className="h-3 w-12 bg-surface-elevated rounded-full" />
            <div className="h-3 w-12 bg-surface-elevated rounded-full" />
          </div>
        </div>
      </div>
    </div>
  )
}

export default PostSkeleton