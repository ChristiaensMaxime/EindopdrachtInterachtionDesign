import { ClipboardCheck, Search } from 'lucide-react'
import { useRef, useState, ViewTransition } from 'react'
import { useSearchParams } from 'react-router'
import { Card } from '~/components/Card'
import { StatusBar } from '~/components/charts/StatusBar'
import { DeadlineFilter, type StatusFilter } from '~/components/DeadlineFilter'
import { DeadlineItem } from '~/components/DeadlineItem'
import { PageHeader } from '~/components/PageHeader'
import { courseName, deadlines, deadlineStatus, NOW, sortDeadlines } from '~/lib/data'
import { addDays, startOfWeek } from '~/lib/dates'
import { startInPageTransition } from '~/lib/transitions'
import type { Deadline } from '~/types'
import './deadlines.css'

const STATUS_VALUES: StatusFilter[] = ['alle', 'te-doen', 'te-laat', 'ingediend']
const endOfWeek = addDays(startOfWeek(NOW), 7) // maandag 00:00 van volgende week

/** In welke groep hoort een deadline? (Figma: Te laat · Deze week · Later · Ingediend) */
function groupOf(deadline: Deadline) {
  const status = deadlineStatus(deadline)
  if (status === 'te-laat') return 'Te laat'
  if (status === 'ingediend') return 'Ingediend'
  return new Date(deadline.due) < endOfWeek ? 'Deze week' : 'Later'
}
const GROUPS = ['Te laat', 'Deze week', 'Later', 'Ingediend']

/**
 * Interactie 2: deadlines filteren.
 * Trigger: typen in "Zoek deadline" of een andere status/vak kiezen.
 * Rules: zichtbare lijst = filter op status, vak en zoekterm, berekend tijdens het renderen.
 * Feedback: items vallen weg of schuiven (view transition), teller in een live region.
 * Loops & modes: 0 resultaten = lege staat met "Filters wissen"; status en vak in de URL.
 *
 * PRESENTATIE §5 + §3: waarom staat de zoekterm NIET in de URL (status en vak wel)?
 * Typen moet direct reageren; een router-navigatie per toets is zwaar en zou elke
 * toets animeren. "Filters wissen" zet de focus terug in het zoekveld (useRef).
 */
export default function DeadlinesPage() {
  const [searchParams, setSearchParams] = useSearchParams()
  const [query, setQuery] = useState('')
  const searchRef = useRef<HTMLInputElement>(null)

  // Filters uit de URL: terug-navigeren zet de vorige filter terug.
  const statusParam = searchParams.get('status') as StatusFilter | null
  const status = statusParam && STATUS_VALUES.includes(statusParam) ? statusParam : 'alle'
  const courseId = searchParams.get('vak') ?? 'alle'

  function setParam(key: string, value: string) {
    // Type "in-page": de items schuiven, de pagina zelf blijft staan.
    startInPageTransition(() =>
      setSearchParams(prev => {
        const next = new URLSearchParams(prev)
        if (value === 'alle') next.delete(key)
        else next.set(key, value)
        return next
      }),
    )
  }

  function clearFilters() {
    setQuery('')
    startInPageTransition(() => setSearchParams({}))
    searchRef.current?.focus()
  }

  // Berekend tijdens het renderen: geen extra state, geen useEffect.
  const search = query.trim().toLowerCase()
  const visible = sortDeadlines(deadlines).filter(deadline => {
    const matchesStatus = status === 'alle' || deadlineStatus(deadline) === status
    const matchesCourse = courseId === 'alle' || deadline.courseId === courseId
    const matchesSearch =
      deadline.title.toLowerCase().includes(search) ||
      courseName(deadline.courseId).toLowerCase().includes(search)
    return matchesStatus && matchesCourse && matchesSearch
  })

  const counts = {
    'te-laat': deadlines.filter(d => deadlineStatus(d) === 'te-laat').length,
    'te-doen': deadlines.filter(d => deadlineStatus(d) === 'te-doen').length,
    ingediend: deadlines.filter(d => deadlineStatus(d) === 'ingediend').length,
  }
  const openCount = counts['te-laat'] + counts['te-doen']

  return (
    <>
      <PageHeader
        overline={`${openCount} open · ${counts['te-laat']} te laat`}
        title="Deadlines"
      />
      <div className="p-deadlines">
        <Card
          title="Status"
          subtitle={`${deadlines.length} opdrachten dit semester`}
          icon={ClipboardCheck}
          className="p-deadlines__status"
        >
          <StatusBar counts={counts} />
          {counts['te-laat'] > 0 && (
            <p className="text-body-sm text-subtle">
              {counts['te-laat'] === 1
                ? 'Eén opdracht is te laat: dien ze vandaag nog in.'
                : `${counts['te-laat']} opdrachten zijn te laat: dien ze vandaag nog in.`}
            </p>
          )}
        </Card>

        <Card title="Alle deadlines" hideHeader className="p-deadlines__list">
          <DeadlineFilter
            query={query}
            status={status}
            courseId={courseId}
            resultCount={visible.length}
            searchRef={searchRef}
            onQueryChange={setQuery}
            onStatusChange={value => setParam('status', value)}
            onCourseChange={value => setParam('vak', value)}
          />

          {visible.length === 0 ? (
            <EmptyState query={query} onClear={clearFilters} />
          ) : (
            GROUPS.map(group => {
              const items = visible.filter(deadline => groupOf(deadline) === group)
              if (items.length === 0) return null
              return (
                // Een groep die helemaal verdwijnt (of verschijnt) animeert als geheel.
                // default="none": verder doen de items zelf de animatie.
                <ViewTransition
                  key={group}
                  enter="deadline-in"
                  exit="deadline-out"
                  default="none"
                >
                  <div className="p-deadlines__group">
                    <h3 className="text-overline text-subtle">
                      {group} · {items.length}
                    </h3>
                    <ul className="c-deadline-list">
                      {items.map(deadline => (
                        // Naam per item: blijvende items schuiven naar hun nieuwe plek.
                        <ViewTransition
                          key={deadline.id}
                          name={`deadline-${deadline.id}`}
                          enter="deadline-in"
                          exit="deadline-out"
                          update="deadline-move"
                        >
                          <DeadlineItem deadline={deadline} />
                        </ViewTransition>
                      ))}
                    </ul>
                  </div>
                </ViewTransition>
              )
            })
          )}
        </Card>
      </div>
    </>
  )
}

function EmptyState({ query, onClear }: { query: string; onClear: () => void }) {
  return (
    <div className="p-deadlines__empty">
      <span className="p-deadlines__empty-icon">
        <Search aria-hidden="true" />
      </span>
      <h3 className="text-heading-sm">Geen deadlines gevonden</h3>
      <p className="text-body-md text-subtle">
        {query.trim() !== ''
          ? `Geen opdracht bevat "${query.trim()}" met deze filters. Probeer een andere zoekterm of status.`
          : 'Geen opdrachten met deze filters. Probeer een andere status of een ander vak.'}
      </p>
      <button type="button" className="c-button" onClick={onClear}>
        Filters wissen
      </button>
    </div>
  )
}
