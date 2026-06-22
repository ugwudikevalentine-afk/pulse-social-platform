import { useEffect, useRef, useCallback } from 'react'

const useInfiniteScroll = (callback, hasMore) => {
  const observerRef = useRef(null)
  const targetRef = useRef(null)

  const handleObserver = useCallback(
    (entries) => {
      const target = entries[0]
      if (target.isIntersecting && hasMore) {
        callback()
      }
    },
    [callback, hasMore]
  )

  useEffect(() => {
    const option = {
      root: null,
      rootMargin: '20px',
      threshold: 0,
    }
    observerRef.current = new IntersectionObserver(handleObserver, option)
    if (targetRef.current) {
      observerRef.current.observe(targetRef.current)
    }
    return () => {
      if (observerRef.current) observerRef.current.disconnect()
    }
  }, [handleObserver])

  return targetRef
}

export default useInfiniteScroll