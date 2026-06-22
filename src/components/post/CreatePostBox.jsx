import React, { useState } from 'react'
import Avatar from '../ui/Avatar'
import CharacterCounter from './CharacterCounter'
import MediaUploadPlaceholder from './MediaUploadPlaceholder'
import { useAuth } from '../../context/AuthContext'
import { useFeedContext } from '../../context/FeedContext'
import { MAX_POST_LENGTH } from '../../utils/constants'

const CreatePostBox = () => {
  const { currentUser } = useAuth()
  const { addPost } = useFeedContext()
  const [content, setContent] = useState('')
  const [isFocused, setIsFocused] = useState(false)
  const [isSubmitting, setIsSubmitting] = useState(false)

  const remaining = MAX_POST_LENGTH - content.length
  const isOverLimit = remaining < 0
  const canSubmit = content.trim().length > 0 && !isOverLimit && !isSubmitting

  const handleSubmit = (e) => {
    e.preventDefault()
    if (!canSubmit) return

    setIsSubmitting(true)
    addPost(content.trim())
    setContent('')
    setIsFocused(false)
    setIsSubmitting(false)
  }

  const handleKeyDown = (e) => {
    if (e.key === 'Enter' && (e.metaKey || e.ctrlKey)) {
      handleSubmit(e)
    }
  }

  return (
    <div className="px-4 py-4 border-b border-surface-border">
      <form onSubmit={handleSubmit}>
        <div className="flex gap-3">
          {/* Avatar */}
          <Avatar
            src={currentUser?.avatar}
            alt={currentUser?.displayName}
            size="md"
            className="shrink-0 mt-1"
          />

          {/* Input area */}
          <div className="flex-1 flex flex-col gap-3">
            <textarea
              value={content}
              onChange={(e) => setContent(e.target.value)}
              onFocus={() => setIsFocused(true)}
              onKeyDown={handleKeyDown}
              placeholder="What's on your mind?"
              rows={isFocused ? 3 : 1}
              className="w-full bg-transparent text-body text-text-primary
                         placeholder:text-text-muted outline-none resize-none
                         transition-all duration-200 leading-relaxed"
            />

            {/* Actions row */}
            {(isFocused || content.length > 0) && (
              <div className="flex items-center justify-between
                              pt-3 border-t border-surface-border animate-fade-in">
                {/* Media actions */}
                <MediaUploadPlaceholder />

                {/* Right side: counter + submit */}
                <div className="flex items-center gap-3">
                  <CharacterCounter contentLength={content.length} />

                  <button
                    type="submit"
                    disabled={!canSubmit}
                    className="px-5 py-2 bg-primary hover:bg-primary-dark
                               text-white text-body-sm font-semibold rounded-xl
                               transition-all duration-200 shadow-hover
                               hover:shadow-glow hover:scale-[1.02] active:scale-[0.98]
                               disabled:opacity-40 disabled:cursor-not-allowed
                               disabled:hover:scale-100"
                  >
                    Post
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      </form>
    </div>
  )
}

export default CreatePostBox