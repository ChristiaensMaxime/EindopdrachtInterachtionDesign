import { Ellipsis } from 'lucide-react'
import { Link, useLocation } from 'react-router'
import { NavItem } from '~/components/NavItem'
import { bottomNav, moreNav } from '~/lib/navigation'
import './BottomBar.css'
import './NavItem.css'

type BottomBarProps = {
  openDeadlineCount: number
}

/** Mobiele variant van de navigatie: 5 items onderaan, binnen duimbereik. */
export function BottomBar({ openDeadlineCount }: BottomBarProps) {
  const { pathname } = useLocation()

  // "Meer" is actief op /meer zelf en op de pagina's die eronder zitten.
  const isMorePage = pathname === '/meer'
  const isUnderMore = moreNav.some(entry => pathname.startsWith(entry.to))
  let moreCurrent: 'page' | 'true' | undefined
  if (isMorePage) moreCurrent = 'page'
  else if (isUnderMore) moreCurrent = 'true'

  return (
    <nav className="c-bottom-bar" aria-label="Hoofdmenu mobiel">
      <ul className="c-bottom-bar__list">
        {bottomNav.map(entry => (
          <NavItem
            key={entry.to}
            entry={entry}
            layout="bottom"
            count={entry.count === 'deadlines' ? openDeadlineCount : undefined}
            countLabel={`${openDeadlineCount} open`}
          />
        ))}
        <li>
          <Link
            to="/meer"
            className="c-nav-item c-nav-item--bottom"
            aria-current={moreCurrent}
          >
            <span className="c-nav-item__icon">
              <Ellipsis aria-hidden="true" />
            </span>
            <span className="c-nav-item__label">Meer</span>
          </Link>
        </li>
      </ul>
    </nav>
  )
}
