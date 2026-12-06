import { Bell } from 'lucide-react'
import { Link } from 'react-router'

/** Bell = link naar de mededelingen (navigeren = link, geen button). */
export function NotificationsLink({ unreadCount }: { unreadCount: number }) {
  const label =
    unreadCount > 0 ? `Meldingen, ${unreadCount} ongelezen` : 'Meldingen'

  return (
    <Link to="/mededelingen" className="c-icon-button" aria-label={label}>
      <Bell className="icon-ring" aria-hidden="true" />
      {unreadCount > 0 && (
        <span className="c-count-badge" aria-hidden="true">
          {unreadCount}
        </span>
      )}
    </Link>
  )
}
