import React, { useState } from 'react'
import PostCard from '../feed/PostCard'
import EmptyState from '../ui/EmptyState'
import { FileText, Heart } from 'lucide-react'
import { useFeedContext } from '../../context/FeedContext'
import { useInteractionContext } from '../../context/InteractionContext'

const ProfileTabs = ({ userId }) => {
  const [activeTab, setActiveTab] = useState('posts')
  const { posts } = useFeedContext()
  const { likedPostIds } = useInteractionContext()

  const userPosts = posts.filter(p => p.authorId === userId)
  const likedPosts = posts.filter(p => likedPostIds.has(p.id))

  const tabs = [
    { id: 'posts', label: 'Posts', count: userPosts.length },
    { id: 'likes', label: 'Likes', count: likedPosts.length },
  ]

  const displayPosts = activeTab === 'posts' ? userPosts : likedPosts

  return (
    <div className="flex flex-col">
      {/* TAB HEADERS */}
      <div className="flex border-b border-surface-border sticky
                      top-[57px] z-10 glass">
        {tabs.map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            className={`
              flex-1 flex items-center justify-center gap-2
              py-3.5 text-body-sm font-semibold
              transition-all duration-200
              ${activeTab === tab.id
                ? 'text-text-primary border-b-2 border-primary'
                : 'text-text-muted hover:text-text-secondary hover:bg-surface-elevated'
              }
            `}
          >
            <span>{tab.label}</span>
            {tab.count > 0 && (
              <span className={`px-1.5 py-0.5 rounded-full text-caption
                                font-bold ${
                activeTab === tab.id
                  ? 'bg-primary/20 text-primary'
                  : 'bg-surface-elevated text-text-muted'
              }`}>
                {tab.count}
              </span>
            )}
          </button>
        ))}
      </div>

      {/* TAB CONTENT */}
      <div className="flex flex-col animate-fade-in">
        {displayPosts.length > 0 ? (
          displayPosts.map(post => (
            <PostCard key={post.id} post={post} />
          ))
        ) : (
          <EmptyState
            icon={activeTab === 'posts' ? FileText : Heart}
            title={
              activeTab === 'posts'
                ? 'No posts yet'
                : 'No liked posts yet'
            }
            description={
              activeTab === 'posts'
                ? 'When this user posts something, it will appear here.'
                : 'Posts that are liked will appear here.'
            }
          />
        )}
      </div>
    </div>
  )
}

export default ProfileTabs