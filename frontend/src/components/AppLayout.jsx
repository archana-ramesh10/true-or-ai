import { useState } from 'react'
import { Outlet } from 'react-router-dom'
import { Menu } from 'lucide-react'
import Sidebar from './Sidebar.jsx'
import Logo from './Logo.jsx'

export default function AppLayout() {
  const [open, setOpen] = useState(false)
  return (
    <div className="min-h-screen">
      <Sidebar open={open} onClose={() => setOpen(false)} />
      <div className="lg:pl-64 print:pl-0">
        <header className="sticky top-0 z-20 flex h-16 items-center justify-between border-b border-line bg-white px-4 lg:hidden print:hidden">
          <Logo />
          <button type="button" onClick={() => setOpen(true)} className="p-2 text-forest" aria-label="Open menu">
            <Menu />
          </button>
        </header>
        <main className="mx-auto max-w-5xl px-4 py-8 sm:px-8 print:p-0">
          <Outlet />
        </main>
      </div>
    </div>
  )
}
