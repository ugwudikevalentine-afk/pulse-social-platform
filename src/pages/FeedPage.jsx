import React from 'react'
import FeedContainer from '../components/feed/FeedContainer'
import CreatePostBox from '../components/post/CreatePostBox'
import { Zap } from 'lucide-react'

const FeedPage = () => {
  return (
    <div className="flex flex-col min-h-screen pb-20 md:pb-0">

      {/* PAGE HEADER */}
      <div className="sticky top-0 z-10 glass border-b border-surface-border">
        <div className="flex items-center justify-between px-4 py-3.5">
          <div className="flex items-center gap-2">
            <Zap className="w-5 h-5 text-primary" strokeWidth={2} />
            <h1 className="text-body font-bold text-text-primary">
              Home
            </h1>
          </div>
          <div className="flex items-center gap-2">
            <span className="text-caption text-text-muted">
              For You
            </span>
          </div>
        </div>

        {/* FEED TABS */}
        <div className="flex border-b border-surface-border">
          <button className="flex-1 py-3 text-body-sm font-semibold
                             text-text-primary border-b-2 border-primary
                             transition-colors duration-200">
            For You
          </button>
          <button className="flex-1 py-3 text-body-sm font-medium
                             text-text-muted hover:text-text-secondary
                             hover:bg-surface-elevated transition-colors duration-200">
            Following
          </button>
        </div>
      </div>

      {/* CREATE POST BOX */}
      <CreatePostBox />

      {/* FEED */}
      <FeedContainer />

    </div>
  )
}

export default FeedPage