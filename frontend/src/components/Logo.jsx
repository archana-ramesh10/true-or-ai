import { Link } from 'react-router-dom'

export default function Logo() {
  return (
    <Link to="/" className="inline-flex items-center gap-2.5">
      <img src="/favicon.svg" alt="" className="size-9" />
      <span className="text-lg font-bold tracking-tight text-forest">True or AI</span>
    </Link>
  )
}
