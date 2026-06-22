import React from 'react'

const EmptyState = ({
  icon: Icon,
  title,
  description,
  action,
}) => {
  return (
    <div className="flex flex-col items-center justify-center py-16 px-8 text-center">
      {Icon && (
        <div className="w-16 h-16 rounded-2xl bg-surface-elevated flex items-center
                        justify-center mb-4 shadow-card">
          <Icon className="w-7 h-7 text-text-muted" strokeWidth={1.5} />
        </div>
      )}
      <h3 className="text-body font-semibold text-text-primary mb-2">
        {title}
      </h3>
      {description && (
        <p className="text-body-sm text-text-secondary max-w-sm leading-relaxed mb-6">
          {description}
        </p>
      )}
      {action && action}
    </div>
  )
}

export default EmptyState