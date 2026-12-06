import { NavLink } from 'react-router'
import type { NavEntry } from '~/lib/navigation'
import './NavItem.css'

type NavItemProps = {
  entry: NavEntry
  count?: number
  /** Label van de teller voor screen readers, bv. "2 ongelezen" */
  countLabel?: string
  layout: 'sidebar' | 'rail' | 'bottom'
}

/**
 * Navigatie = link. NavLink zet zelf aria-current="page" op de actieve link;
 * de CSS stijlt op dat attribuut (indicator + SemiBold + hoofdkleur).
 */
export function NavItem({ entry, count, countLabel, layout }: NavItemProps) {
  const Icon = entry.icon
  const label = layout === 'bottom' ? (entry.shortLabel ?? entry.label) : entry.label
  const hasCount = count !== undefined && count > 0

  return (
    <li>
      <NavLink
        to={entry.to}
        end={entry.end}
        className={`c-nav-item c-nav-item--${layout}`}
      >
        <span className="c-nav-item__icon">
          <Icon className={entry.iconClass} aria-hidden="true" />
          {hasCount && layout !== 'sidebar' && (
            <span className="c-nav-item__dot" aria-hidden="true">
              {count}
            </span>
          )}
        </span>
        <span className={layout === 'rail' ? 'visually-hidden' : 'c-nav-item__label'}>
          {label}
          {hasCount && <span className="visually-hidden">, {countLabel}</span>}
        </span>
        {hasCount && layout === 'sidebar' && (
          <span className="c-nav-item__count" aria-hidden="true">
            {count}
          </span>
        )}
        {layout === 'rail' && (
          <span className="c-nav-item__tooltip" aria-hidden="true">
            {label}
          </span>
        )}
      </NavLink>
    </li>
  )
}
