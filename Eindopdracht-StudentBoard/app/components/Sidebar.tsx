import { Menu } from 'lucide-react'
import { Logo } from '~/components/Logo'
import { NavItem } from '~/components/NavItem'
import { mainNav, secondaryNav, type NavEntry } from '~/lib/navigation'
import './Sidebar.css'

type SidebarProps = {
  collapsed: boolean
  onToggle: () => void
  openDeadlineCount: number
  unreadCount: number
}

/**
 * Hoofdnavigatie op desktop. De hamburger klapt ze in tot een rail van 80px
 * (aria-expanded vertelt een screen reader of ze open is).
 */
export function Sidebar({
  collapsed,
  onToggle,
  openDeadlineCount,
  unreadCount,
}: SidebarProps) {
  const layout = collapsed ? 'rail' : 'sidebar'

  function countFor(entry: NavEntry) {
    if (entry.count === 'deadlines') {
      return { count: openDeadlineCount, label: `${openDeadlineCount} open` }
    }
    if (entry.count === 'unread') {
      return { count: unreadCount, label: `${unreadCount} ongelezen` }
    }
    return { count: undefined, label: undefined }
  }

  return (
    <div className="c-sidebar" data-collapsed={collapsed}>
      <div className="c-sidebar__top">
        <button
          type="button"
          className="c-icon-button"
          aria-expanded={!collapsed}
          aria-controls="sidebar-nav"
          aria-label="Menu"
          onClick={onToggle}
        >
          <Menu aria-hidden="true" />
        </button>
        {!collapsed && <Logo />}
      </div>

      <nav id="sidebar-nav" className="c-sidebar__nav" aria-label="Hoofdmenu">
        <ul className="c-sidebar__list">
          {mainNav.map(entry => {
            const { count, label } = countFor(entry)
            return (
              <NavItem
                key={entry.to}
                entry={entry}
                layout={layout}
                count={count}
                countLabel={label}
              />
            )
          })}
        </ul>
        <ul className="c-sidebar__list c-sidebar__list--bottom">
          {secondaryNav.map(entry => (
            <NavItem key={entry.to} entry={entry} layout={layout} />
          ))}
        </ul>
      </nav>
    </div>
  )
}
