import { Link, Outlet, useParams, useSearchParams } from 'react-router'
import { Card } from '~/components/Card'
import { PageHeader } from '~/components/PageHeader'
import { ToggleGroup } from '~/components/ToggleGroup'
import { useAppState } from '~/lib/app-state'
import { announcements } from '~/lib/data'
import { ago } from '~/lib/dates'
import './mededelingen.css'

type Filter = 'alle' | 'ongelezen'

/** Lijst + detail. Het detail komt via <Outlet /> (geneste route). */
export default function MededelingenPage() {
  const appState = useAppState()
  const { unreadIds, markRead } = appState
  const { announcementId } = useParams()
  const [searchParams, setSearchParams] = useSearchParams()
  const filter: Filter = searchParams.get('filter') === 'ongelezen' ? 'ongelezen' : 'alle'

  const visible =
    filter === 'ongelezen'
      ? announcements.filter(item => unreadIds.includes(item.id))
      : announcements

  // De filter blijft in de URL staan als je een mededeling opent.
  const query = filter === 'ongelezen' ? '?filter=ongelezen' : ''

  return (
    <div className="p-news-page" data-detail={announcementId !== undefined}>
      <PageHeader
        overline={`${unreadIds.length} ongelezen`}
        title="Mededelingen"
        actions={
          <ToggleGroup
            label="Filter"
            value={filter}
            onChange={next => setSearchParams(next === 'alle' ? {} : { filter: next })}
            options={[
              { value: 'alle', label: 'Alle' },
              { value: 'ongelezen', label: `Ongelezen (${unreadIds.length})` },
            ]}
          />
        }
      />

      <div className="p-news">
        <Card title="Alle mededelingen" hideHeader className="p-news__list">
          {visible.length > 0 ? (
            <ul className="p-news__items">
              {visible.map(item => {
                const isUnread = unreadIds.includes(item.id)
                return (
                  <li key={item.id}>
                    <Link
                      to={`/mededelingen/${item.id}${query}`}
                      className="c-announcement"
                      data-unread={isUnread}
                      aria-current={item.id === announcementId ? 'page' : undefined}
                      onClick={() => markRead(item.id)}
                    >
                      <span className="c-announcement__dot" aria-hidden="true" />
                      <span className="c-announcement__title">
                        {isUnread && <span className="visually-hidden">Ongelezen: </span>}
                        {item.title}
                      </span>
                      <span className="c-announcement__meta">
                        {item.source} · {ago(new Date(item.date))}
                      </span>
                    </Link>
                  </li>
                )
              })}
            </ul>
          ) : (
            <p className="text-body-md text-subtle">Alles gelezen. Goed bezig!</p>
          )}
        </Card>

        <div className="p-news__detail">
          {/* Geef de state door aan de geneste route. */}
          <Outlet context={appState} />
        </div>
      </div>
    </div>
  )
}
