import React from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { ArrowLeft } from 'lucide-react'
import ProfileHeader from '../components/profile/ProfileHeader'
import ProfileTabs from '../components/profile/ProfileTabs'
import EmptyState from '../components/ui/EmptyState'
import { useAuth } from '../context/AuthContext'
import { useUserContext } from '../context/UserContext'
import { MOCK_CURRENT_USER } from '../data/mockUsers'
import { User } from 'lucide-react'

const ProfilePage = () => {
  const { username } = useParams()
  const navigate = useNavigate()
  const { currentUser } = useAuth()
  const { users } = useUserContext()

  // Determine which user to show
  const profileUser = username
    ? users.find(u => u.username === username) ||
      (username === currentUser?.username ? MOCK_CURRENT_USER : null)
    : MOCK_CURRENT_USER

  if (!profileUser) {
    return (
      <div className="flex flex-col min-h-screen pb-20 md:pb-0">
        <div className="sticky top-0 z-10 glass border-b border-surface-border">
          <div className="flex items-center gap-3 px-4 py-3.5">
            <button
              onClick={() => navigate(-1)}
              className="w-8 h-8 flex items-center justify-center rounded-full
                         hover:bg-surface-elevated text-text-muted
                         hover:text-text-primary transition-colors duration-200"
            >
              <ArrowLeft className="w-4 h-4" />
            </button>
            <h1 className="text-body font-bold text-text-primary">
              Profile
            </h1>
          </div>
        </div>
        <EmptyState
          icon={User}
          title="User not found"
          description="This account does not exist or may have been removed."
        />
      </div>
    )
  }

  return (
    <div className="flex flex-col min-h-screen pb-20 md:pb-0">

      {/* PAGE HEADER */}
      <div className="sticky top-0 z-10 glass border-b border-surface-border">
        <div className="flex items-center gap-3 px-4 py-3.5">
          <button
            onClick={() => navigate(-1)}
            className="w-8 h-8 flex items-center justify-center rounded-full
                       hover:bg-surface-elevated text-text-muted
                       hover:text-text-primary transition-colors duration-200"
          >
            <ArrowLeft className="w-4 h-4" />
          </button>
          <div>
            <h1 className="text-body font-bold text-text-primary leading-tight">
              {profileUser?.displayName}
            </h1>
            <p className="text-caption text-text-muted">
              @{profileUser?.username}
            </p>
          </div>
        </div>
      </div>

      {/* PROFILE HEADER */}
      <ProfileHeader user={profileUser} />

      {/* PROFILE TABS */}
      <ProfileTabs userId={profileUser?.id} />

    </div>
  )
}

export default ProfilePage