import React, { useState } from 'react'
import { Outlet } from 'react-router-dom'
import LeftSidebar from './LeftSidebar'
import RightPanel from './RightPanel'
import BottomNav from './BottomNav'
import CreatePostModal from '../post/CreatePostModal'

const AppLayout = () => {
  const [isCreatePostOpen, setIsCreatePostOpen] = useState(false)

  return (
    <div className="min-h-screen bg-surface-base flex justify-center">
      <div className="w-full max-w-[1280px] flex relative">

        {/* LEFT SIDEBAR */}
        <aside className="hidden md:flex flex-col sticky top-0 h-screen w-[240px] lg:w-[260px] shrink-0">
          <LeftSidebar onCreatePost={() => setIsCreatePostOpen(true)} />
        </aside>

        {/* MAIN CONTENT */}
        <main className="flex-1 min-h-screen border-x border-surface-border">
          <Outlet />
        </main>

        {/* RIGHT PANEL */}
        <aside className="hidden lg:flex flex-col sticky top-0 h-screen w-[320px] shrink-0">
          <RightPanel />
        </aside>
      </div>

      {/* MOBILE BOTTOM NAV */}
      <BottomNav onCreatePost={() => setIsCreatePostOpen(true)} />

      {/* CREATE POST MODAL */}
      <CreatePostModal
        isOpen={isCreatePostOpen}
        onClose={() => setIsCreatePostOpen(false)}
      />
    </div>
  )
}

export default AppLayout