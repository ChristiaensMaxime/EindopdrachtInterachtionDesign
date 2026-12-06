import { ChevronRight } from 'lucide-react'
import { Link } from 'react-router'
import { PageHeader } from '~/components/PageHeader'
import { useAppState } from '~/lib/app-state'
import { courses } from '~/lib/data'
import { moreNav } from '~/lib/navigation'
import './meer.css'

/** Mobiel: de pagina's die niet in de bottom bar passen. */
export default function MeerPage() {
  const { unreadIds } = useAppState()

  function descriptionFor(to: string, fallback: string) {
    if (to === '/vakken') return `${courses.length} vakken dit jaar`
    if (to === '/mededelingen') return `${unreadIds.length} ongelezen`
    return fallback
  }

  return (
    <>
      <PageHeader title="Meer" />
      <nav aria-label="Meer" className="p-more">
        <ul>
          {moreNav.map(entry => {
            const Icon = entry.icon
            const count = entry.count === 'unread' ? unreadIds.length : 0
            return (
              <li key={entry.to}>
                <Link to={entry.to} className="p-more__link">
                  <span className="p-more__icon">
                    <Icon className={entry.iconClass} aria-hidden="true" />
                  </span>
                  <span className="p-more__text">
                    <span className="text-label-md-strong">{entry.label}</span>
                    <span className="text-body-sm text-subtle">
                      {descriptionFor(entry.to, entry.description)}
                    </span>
                  </span>
                  {count > 0 && (
                    <span className="c-count-badge p-more__badge" aria-hidden="true">
                      {count}
                    </span>
                  )}
                  <ChevronRight className="p-more__chevron icon-forward" aria-hidden="true" />
                </Link>
              </li>
            )
          })}
        </ul>
      </nav>
    </>
  )
}
