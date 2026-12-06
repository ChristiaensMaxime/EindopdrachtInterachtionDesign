import { ChevronLeft } from 'lucide-react'
import { Link } from 'react-router'
import { Avatar } from '~/components/Avatar'
import { Logo } from '~/components/Logo'
import { NotificationsLink } from '~/components/NotificationsLink'
import './AppBar.css'

export type BackLink = { to: string; label: string }

type AppBarProps = {
  unreadCount: number
  /** Op een detailpagina: terugknop + titel in plaats van het logo */
  back?: BackLink
}

/** Mobiele kop: logo (of terug), meldingen en account rechtsboven. */
export function AppBar({ unreadCount, back }: AppBarProps) {
  return (
    <header className="c-app-bar">
      {back ? (
        <Link to={back.to} className="c-app-bar__back">
          <ChevronLeft className="icon-back" aria-hidden="true" />
          <span>
            <span className="visually-hidden">Terug naar </span>
            {back.label}
          </span>
        </Link>
      ) : (
        <Logo />
      )}
      <div className="c-app-bar__actions">
        <NotificationsLink unreadCount={unreadCount} />
        <Avatar asLink />
      </div>
    </header>
  )
}
