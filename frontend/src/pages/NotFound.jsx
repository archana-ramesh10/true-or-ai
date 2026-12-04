import { Link } from 'react-router-dom'
import { EmptyState } from '../components/States.jsx'

export default function NotFound() {
  return (
    <EmptyState title="Page not found" message="The page you asked for does not exist.">
      <Link to="/dashboard" className="btn-primary">Go to dashboard</Link>
    </EmptyState>
  )
}
