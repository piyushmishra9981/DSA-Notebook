import { Link } from 'react-router-dom'
import { Compass } from 'lucide-react'
import EmptyState from '../components/ui/EmptyState.jsx'
import Button from '../components/ui/Button.jsx'

export default function NotFoundPage() {
  return (
    <div className="py-12">
      <EmptyState
        icon={Compass}
        title="Page not found"
        description="The route you tried to open does not exist in DSA Mastery. Head back to the Dashboard to continue tracking your 120 questions."
        action={
          <Link to="/">
            <Button variant="primary">Return to Dashboard</Button>
          </Link>
        }
      />
    </div>
  )
}
