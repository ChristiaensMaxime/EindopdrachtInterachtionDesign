import { GraduationCap } from 'lucide-react'
import { Link } from 'react-router'
import './Logo.css'

/** Logo = link naar het overzicht (pattern affordance). */
export function Logo({ showName = true }: { showName?: boolean }) {
  return (
    <Link to="/" className="c-logo">
      <span className="c-logo__mark">
        <GraduationCap className="icon-tilt" aria-hidden="true" />
      </span>
      <span className={showName ? 'c-logo__name' : 'visually-hidden'}>
        Studieboard
      </span>
    </Link>
  )
}
