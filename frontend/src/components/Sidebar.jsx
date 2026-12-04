import { NavLink } from 'react-router-dom'
import { Bot, History, Info, LayoutDashboard, ScanSearch, X } from 'lucide-react'
import Logo from './Logo.jsx'

const ITEMS = [
  { to: '/dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { to: '/analyze', label: 'Analyse Image', icon: ScanSearch },
  { to: '/history', label: 'History', icon: History },
  { to: '/generators', label: 'AI Generators', icon: Bot },
  { to: '/about', label: 'About Project', icon: Info },
]

export default function Sidebar({ open, onClose }) {
  return (
    <>
      {open && <div className="fixed inset-0 z-30 bg-ink/30 lg:hidden" onClick={onClose} />}
      <aside
        className={`fixed inset-y-0 left-0 z-40 flex w-64 flex-col border-r border-line bg-white p-5 transition-transform lg:visible lg:translate-x-0 print:hidden ${
          open ? 'translate-x-0' : 'invisible -translate-x-full'
        }`}
      >
        <div className="flex items-center justify-between">
          <Logo />
          <button type="button" onClick={onClose} className="p-1 lg:hidden" aria-label="Close menu">
            <X className="size-5" />
          </button>
        </div>
        <nav className="mt-8 flex flex-col gap-1" aria-label="Application">
          {ITEMS.map(({ to, label, icon: Icon }) => (
            <NavLink
              key={to}
              to={to}
              onClick={onClose}
              className={({ isActive }) =>
                `flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium ${
                  isActive ? 'bg-mint text-forest' : 'text-muted hover:bg-page hover:text-forest'
                }`
              }
            >
              <Icon className="size-[18px]" /> {label}
            </NavLink>
          ))}
        </nav>
        <p className="mt-auto rounded-xl bg-page p-3 text-xs leading-relaxed text-muted">
          Results describe evidence found in a file. They are not proof of truth.
        </p>
      </aside>
    </>
  )
}
