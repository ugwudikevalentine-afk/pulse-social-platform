import React, { useState } from 'react'
import { Zap } from 'lucide-react'
import Modal from '../ui/Modal'
import Avatar from '../ui/Avatar'
import CharacterCounter from './CharacterCounter'
import MediaUploadPlaceholder from './MediaUploadPlaceholder'
import { useAuth } from '../../context/AuthContext'
import { useFeedContext } from '../../context/FeedContext'
import { MAX_POST_LENGTH } from '../../utils/constants'

const CreatePostModal = ({ isOpen, onClose }) => {
  const { currentUser } = useAuth()
  const { addPost } = useFeedContext()
  const [content, setContent] = useState('')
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
    setIsSubmitting(false)
    onClose()
  }

  const handleKeyDown = (e) => {
    if (e.key === 'Enter' && (e.metaKey || e.ctrlKey)) {
      handleSubmit(e)
    }
  }

  const handleClose = () => {
    setContent('')
    onClose()
  }

  return (
    <Modal isOpen={isOpen} onClose={handleClose}>
      <div className="p-4">
        {/* Header */}
        <div className="flex items-center justify-between mb-4 pt-2">
          <div className="flex items-center gap-2">
            <div className="w-7 h-7 logo-gradient rounded-lg flex items-center
                            justify-center">
              <Zap className="w-4 h-4 text-white" strokeWidth={2.5} />
            </div>
            <span className="text-body-sm font-semibold gradient-text">
              New Post
            </span>
          </div>
        </div>

        {/* Post form */}
        <form onSubmit={handleSubmit}>
          <div className="flex gap-3">
            {/* Avatar */}
            <Avatar
              src={currentUser?.avatar}
              alt={currentUser?.displayName}
              size="md"
              className="shrink-0 mt-1"
            />

            {/* Input */}
            <div className="flex-1">
              <textarea
                value={content}
                onChange={(e) => setContent(e.target.value)}
                onKeyDown={handleKeyDown}
                placeholder="What's on your mind?"
                rows={4}
                autoFocus
                className="w-full bg-transparent text-body text-text-primary
                           placeholder:text-text-muted outline-none resize-none
                           leading-relaxed"
              />
            </div>
          </div>

          {/* Footer actions */}
          <div className="flex items-center justify-between mt-4
                          pt-4 border-t border-surface-border">
            <MediaUploadPlaceholder />

            <div className="flex items-center gap-3">
              <CharacterCounter contentLength={content.length} />

              <button
                type="submit"
                disabled={!canSubmit}
                className="px-6 py-2.5 bg-primary hover:bg-primary-dark
                           text-white text-body-sm font-semibold rounded-xl
                           transition-all duration-200 shadow-hover
                           hover:shadow-glow hover:scale-[1.02] active:scale-[0.98]
                           disabled:opacity-40 disabled:cursor-not-allowed
                           disabled:hover:scale-100"
              >
                {isSubmitting ? 'Posting...' : 'Post'}
              </button>
            </div>
          </div>
        </form>
      </div>
    </Modal>
  )
}

export default CreatePostModal