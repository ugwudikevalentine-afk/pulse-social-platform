import React, { useEffect, useRef, useCallback } from 'react'
import PostCard from './PostCard'
import PostSkeleton from './PostSkeleton'
import EmptyState from '../ui/EmptyState'
import Spinner from '../ui/Spinner'
import { useFeedContext } from '../../context/FeedContext'
import { FileText } from 'lucide-react'

const FeedContainer = () => {
  const { posts, isLoading, hasMore, loadMorePosts } = useFeedContext()
  const observerRef = useRef(null)
  const loadMoreRef = useRef(null)

  const handleObserver = useCallback(
    (entries) => {
      const target = entries[0]
      if (target.isIntersecting && hasMore && !isLoading) {
        loadMorePosts()
      }
    },
    [hasMore, isLoading, loadMorePosts]
  )

  useEffect(() => {
    const option = {
      root: null,
      rootMargin: '20px',
      threshold: 0,
    }
    observerRef.current = new IntersectionObserver(handleObserver, option)
    if (loadMoreRef.current) {
      observerRef.current.observe(loadMoreRef.current)
    }
    return () => {
      if (observerRef.current) observerRef.current.disconnect()
    }
  }, [handleObserver])

  if (!isLoading && posts.length === 0) {
    return (
      <EmptyState
        icon={FileText}
        title="No posts yet"
        description="Be the first to post something. Your feed will fill up as you follow more creators."
      />
    )
  }

  return (
    <div className="flex flex-col">
      {/* Posts list */}
      {posts.map((post) => (
        <PostCard key={post.id} post={post} />
      ))}

      {/* Loading skeletons */}
      {isLoading && (
        <>
          <PostSkeleton />
          <PostSkeleton />
          <PostSkeleton />
        </>
      )}

      {/* Infinite scroll trigger */}
      <div ref={loadMoreRef} className="py-4 flex justify-center">
        {isLoading && <Spinner size="md" />}
        {!hasMore && !isLoading && (
          <p className="text-body-sm text-text-muted py-4">
            You are all caught up! 🎉
          </p>
        )}
      </div>
    </div>
  )
}

export default FeedContainer