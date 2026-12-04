import { useState } from 'react'
import { Link } from 'react-router-dom'
import { Menu, X } from 'lucide-react'
import Logo from './Logo.jsx'

const LINKS = [
  { label: 'Home', to: '/' },
  { label: 'About', to: '/about' },
  { label: 'How It Works', to: '/#how-it-works' },
  { label: 'Contact', to: '/#contact' },
]

export default function Navbar() {
  const [open, setOpen] = useState(false)
  const close = () => setOpen(false)

  return (
    <header className="sticky top-0 z-30 border-b border-line bg-page/95 backdrop-blur">
      <div className="container-page flex h-16 items-center justify-between">
        <Logo />
        <nav className="hidden items-center gap-8 md:flex" aria-label="Main">
          {LINKS.map((link) => (
            <Link key={link.label} to={link.to} className="text-sm font-medium text-ink hover:text-leaf">
              {link.label}
            </Link>
          ))}
          <Link to="/dashboard" className="btn-primary">Open Dashboard</Link>
        </nav>
        <button
          type="button"
          className="rounded-lg p-2 text-forest md:hidden"
          onClick={() => setOpen(!open)}
          aria-expanded={open}
          aria-label="Toggle menu"
        >
          {open ? <X /> : <Menu />}
        </button>
      </div>
      {open && (
        <nav className="container-page flex flex-col gap-1 pb-4 md:hidden" aria-label="Mobile">
          {LINKS.map((link) => (
            <Link key={link.label} to={link.to} onClick={close} className="rounded-lg px-3 py-2 font-medium hover:bg-mint">
              {link.label}
            </Link>
          ))}
          <Link to="/dashboard" onClick={close} className="btn-primary mt-2">Open Dashboard</Link>
        </nav>
      )}
    </header>
  )
}
