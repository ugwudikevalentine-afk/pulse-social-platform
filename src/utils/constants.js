export const APP_NAME = 'Pulse'
export const APP_TAGLINE = 'Where creators connect'
export const MAX_POST_LENGTH = 280
export const MAX_COMMENT_LENGTH = 280
export const POSTS_PER_PAGE = 10
export const SUGGESTED_USERS_COUNT = 5

export const NOTIFICATION_TYPES = {
  LIKE: 'like',
  COMMENT: 'comment',
  FOLLOW: 'follow',
  REPOST: 'repost',
}

export const POST_ACTIONS = {
  LIKE: 'LIKE',
  UNLIKE: 'UNLIKE',
  BOOKMARK: 'BOOKMARK',
  UNBOOKMARK: 'UNBOOKMARK',
  DELETE: 'DELETE',
}

export const NAV_ITEMS = [
  { label: 'Home', path: '/feed', icon: 'Home' },
  { label: 'Explore', path: '/explore', icon: 'Compass' },
  { label: 'Notifications', path: '/notifications', icon: 'Bell' },
  { label: 'Profile', path: '/profile', icon: 'User' },
]

export const TRENDING_TOPICS = [
  { tag: '#WebDev', posts: '12.4K posts' },
  { tag: '#AITools', posts: '8.9K posts' },
  { tag: '#ReactJS', posts: '6.2K posts' },
  { tag: '#OpenSource', posts: '4.7K posts' },
  { tag: '#BuildInPublic', posts: '3.1K posts' },
]