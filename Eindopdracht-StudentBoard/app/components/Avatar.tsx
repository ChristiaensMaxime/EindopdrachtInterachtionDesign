import { Link } from 'react-router'
import { student } from '~/lib/data'
import './Avatar.css'

type AvatarProps = {
  size?: 'md' | 'lg'
  /** Als link naar Account (rechtsboven = pattern affordance) */
  asLink?: boolean
}

export function Avatar({ size = 'md', asLink = false }: AvatarProps) {
  const initials = (
    <span className={`c-avatar c-avatar--${size}`} aria-hidden="true">
      {student.initialen}
    </span>
  )

  if (!asLink) return initials

  return (
    <Link to="/account" className="c-avatar-link">
      {initials}
      <span className="visually-hidden">Account van {student.naam}</span>
    </Link>
  )
}
