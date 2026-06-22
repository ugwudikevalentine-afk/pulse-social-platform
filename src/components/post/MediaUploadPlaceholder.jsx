import React from 'react'
import { Image, Film, Smile, MapPin } from 'lucide-react'
import Tooltip from '../ui/Tooltip'

const MediaUploadPlaceholder = () => {
  const actions = [
    { icon: Image, label: 'Add image', color: 'hover:text-primary' },
    { icon: Film, label: 'Add video', color: 'hover:text-accent-pink' },
    { icon: Smile, label: 'Add emoji', color: 'hover:text-accent-amber' },
    { icon: MapPin, label: 'Add location', color: 'hover:text-accent-green' },
  ]

  return (
    <div className="flex items-center gap-1">
      {actions.map(({ icon: Icon, label, color }) => (
        <Tooltip key={label} content={label} position="top">
          <button
            type="button"
            className={`w-9 h-9 flex items-center justify-center rounded-xl
                       text-text-muted ${color} hover:bg-surface-elevated
                       transition-all duration-200 hover:scale-110 active:scale-95`}
          >
            <Icon className="w-5 h-5" strokeWidth={1.75} />
          </button>
        </Tooltip>
      ))}
    </div>
  )
}

export default MediaUploadPlaceholder