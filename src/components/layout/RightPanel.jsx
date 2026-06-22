import React from 'react'
import { TrendingUp, Hash } from 'lucide-react'
import SuggestedUsers from '../users/SuggestedUsers'
import { TRENDING_TOPICS } from '../../utils/constants'

const RightPanel = () => {
  return (
    <div className="flex flex-col gap-6 py-6 px-5 overflow-y-auto no-scrollbar">

      {/* SUGGESTED USERS */}
      <SuggestedUsers />

      {/* TRENDING TOPICS */}
      <div className="bg-surface-card rounded-xl border border-surface-border overflow-hidden">
        <div className="flex items-center gap-2 px-4 py-3.5 border-b border-surface-border">
          <TrendingUp className="w-4 h-4 text-primary" strokeWidth={2} />
          <h3 className="text-body-sm font-semibold text-text-primary">
            Trending Topics
          </h3>
        </div>
        <div className="divide-y divide-surface-border">
          {TRENDING_TOPICS.map((topic, index) => (
            <button
              key={topic.tag}
              className="w-full flex items-center justify-between px-4 py-3
                         hover:bg-surface-elevated transition-colors duration-200 text-left"
            >
              <div className="flex items-center gap-2.5">
                <span className="text-caption text-text-muted font-medium w-4">
                  {index + 1}
                </span>
                <div>
                  <p className="text-body-sm font-semibold text-primary
                                hover:text-primary-light transition-colors">
                    {topic.tag}
                  </p>
                  <p className="text-caption text-text-muted">{topic.posts}</p>
                </div>
              </div>
              <Hash className="w-3.5 h-3.5 text-text-muted" />
            </button>
          ))}
        </div>
      </div>

      {/* FOOTER */}
      <div className="px-2">
        <p className="text-caption text-text-muted leading-relaxed">
          © 2024 Pulse · Creator Platform
          <br />
          <span className="hover:text-text-secondary cursor-pointer transition-colors">
            Privacy
          </span>
          {' · '}
          <span className="hover:text-text-secondary cursor-pointer transition-colors">
            Terms
          </span>
          {' · '}
          <span className="hover:text-text-secondary cursor-pointer transition-colors">
            Help
          </span>
        </p>
      </div>
    </div>
  )
}

export default RightPanel