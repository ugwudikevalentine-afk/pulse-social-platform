import React, { useState } from 'react'
import { Compass, Search, X } from 'lucide-react'
import UserCard from '../components/users/UserCard'
import { useUserContext } from '../context/UserContext'
import { TRENDING_TOPICS } from '../utils/constants'

const ExplorePage = () => {
  const { users } = useUserContext()
  const [searchQuery, setSearchQuery] = useState('')

  const filteredUsers = users.filter(user =>
    user.displayName.toLowerCase().includes(searchQuery.toLowerCase()) ||
    user.username.toLowerCase().includes(searchQuery.toLowerCase()) ||
    user.bio?.toLowerCase().includes(searchQuery.toLowerCase())
  )

  return (
    <div className="flex flex-col min-h-screen pb-20 md:pb-0">

      {/* PAGE HEADER */}
      <div className="sticky top-0 z-10 glass border-b border-surface-border">
        <div className="flex items-center gap-2 px-4 py-3.5">
          <Compass className="w-5 h-5 text-primary" strokeWidth={2} />
          <h1 className="text-body font-bold text-text-primary">
            Explore
          </h1>
        </div>

        {/* SEARCH BAR */}
        <div className="px-4 pb-3">
          <div className="flex items-center gap-2.5 bg-surface-elevated
                          border border-surface-border rounded-xl px-3.5 py-2.5
                          focus-within:border-primary/50 transition-colors duration-200">
            <Search className="w-4 h-4 text-text-muted shrink-0" strokeWidth={1.75} />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search creators..."
              className="flex-1 bg-transparent text-body-sm text-text-primary
                         placeholder:text-text-muted outline-none"
            />
            {searchQuery && (
              <button
                onClick={() => setSearchQuery('')}
                className="text-text-muted hover:text-text-primary
                           transition-colors duration-200"
              >
                <X className="w-4 h-4" />
              </button>
            )}
          </div>
        </div>
      </div>

      {/* TRENDING TOPICS */}
      {!searchQuery && (
        <div className="px-4 py-4 border-b border-surface-border">
          <h2 className="text-body-sm font-semibold text-text-primary mb-3">
            Trending Topics
          </h2>
          <div className="flex flex-wrap gap-2">
            {TRENDING_TOPICS.map((topic) => (
              <button
                key={topic.tag}
                className="flex items-center gap-1.5 px-3.5 py-2
                           bg-surface-elevated hover:bg-primary/10
                           border border-surface-border hover:border-primary/30
                           rounded-xl text-body-sm font-medium text-text-secondary
                           hover:text-primary transition-all duration-200"
              >
                <span>{topic.tag}</span>
                <span className="text-caption text-text-muted">
                  {topic.posts}
                </span>
              </button>
            ))}
          </div>
        </div>
      )}

      {/* USERS SECTION */}
      <div className="flex flex-col">
        <div className="px-4 py-3 border-b border-surface-border">
          <h2 className="text-body-sm font-semibold text-text-primary">
            {searchQuery
              ? `Results for "${searchQuery}"`
              : 'All Creators'
            }
            <span className="ml-2 text-text-muted font-normal">
              {filteredUsers.length} found
            </span>
          </h2>
        </div>

        {/* USER LIST */}
        {filteredUsers.length > 0 ? (
          <div className="divide-y divide-surface-border animate-fade-in">
            {filteredUsers.map((user) => (
              <UserCard
                key={user.id}
                user={user}
                showBio={true}
              />
            ))}
          </div>
        ) : (
          <div className="flex flex-col items-center justify-center py-16 px-8 text-center">
            <div className="w-16 h-16 rounded-2xl bg-surface-elevated
                            flex items-center justify-center mb-4">
              <Search className="w-7 h-7 text-text-muted" strokeWidth={1.5} />
            </div>
            <h3 className="text-body font-semibold text-text-primary mb-2">
              No creators found
            </h3>
            <p className="text-body-sm text-text-secondary max-w-sm">
              Try searching with a different name or username.
            </p>
          </div>
        )}
      </div>
    </div>
  )
}

export default ExplorePage