import { useCallback, useState } from 'react'
import { Outlet } from 'react-router-dom'
import Sidebar from './Sidebar.jsx'
import MobileDrawer from './MobileDrawer.jsx'
import TopBar from './TopBar.jsx'
import ToastContainer from '../ui/ToastContainer.jsx'

export default function AppShell() {
  const [drawerOpen, setDrawerOpen] = useState(false)

  const handleCloseDrawer = useCallback(() => {
    setDrawerOpen(false)
  }, [])

  return (
    <div className="min-h-dvh flex w-full overflow-x-clip">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:rounded-lg focus:bg-blue-600 focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-white"
      >
        Skip to main content
      </a>

      <Sidebar />
      <MobileDrawer open={drawerOpen} onClose={handleCloseDrawer} />

      <div className="flex-1 flex flex-col min-w-0">
        <TopBar onOpenDrawer={() => setDrawerOpen(true)} drawerOpen={drawerOpen} />

        <main
          id="main-content"
          className="flex-1 min-w-0 px-3 sm:px-6 lg:px-8 py-5 sm:py-7 max-w-[1680px] w-full mx-auto"
        >
          <Outlet />
        </main>

        <footer className="border-t border-slate-800/60 px-3 sm:px-6 lg:px-8 py-4">
          <div className="max-w-[1680px] mx-auto flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-slate-500">
            <p>DSA Mastery — Placement 2029 · 11 Phases · 120 Problems · 165 MCQs</p>
            <p>Progress is automatically saved in your browser&apos;s local storage.</p>
          </div>
        </footer>
      </div>

      <ToastContainer />
    </div>
  )
}
