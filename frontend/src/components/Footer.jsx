import { Link } from 'react-router-dom'
import Logo from './Logo.jsx'
import { SITE } from '../data/siteInfo.js'

const COLUMNS = [
  { title: 'Application', links: [['Dashboard', '/dashboard'], ['Analyse Image', '/analyze'], ['History', '/history']] },
  { title: 'Learn', links: [['AI Generators', '/generators'], ['About Project', '/about'], ['How It Works', '/#how-it-works']] },
]

export default function Footer() {
  return (
    <footer className="border-t border-line bg-white">
      <div className="container-page grid gap-8 py-12 md:grid-cols-[2fr_1fr_1fr]">
        <div>
          <Logo />
          <p className="mt-3 max-w-sm text-sm text-muted">{SITE.tagline}. An academic Computer Science Engineering project.</p>
        </div>
        {COLUMNS.map((column) => (
          <div key={column.title}>
            <h2 className="text-sm font-semibold">{column.title}</h2>
            <ul className="mt-3 space-y-2 text-sm">
              {column.links.map(([label, to]) => (
                <li key={to}><Link to={to} className="text-muted hover:text-forest">{label}</Link></li>
              ))}
            </ul>
          </div>
        ))}
      </div>
      <p className="border-t border-line py-4 text-center text-xs text-muted">
        © {new Date().getFullYear()} {SITE.name} · {SITE.institution}
      </p>
    </footer>
  )
}
