import { MapPin } from 'lucide-react'
import { useEffect, useRef } from 'react'
import { Link, useParams } from 'react-router'
import { MOBILE_QUERY, useMediaQuery } from '~/hooks/useMediaQuery'
import { pageLoad, useAppState } from '~/lib/app-state'
import { announcements, courseName } from '~/lib/data'
import { relativeDay, shortDate, time } from '~/lib/dates'
import './mededeling-detail.css'

// Mobiel: terugknop in de app bar.
export const handle = { back: { to: '/mededelingen', label: 'Mededeling' } }

export default function MededelingDetail() {
  const { announcementId } = useParams()
  const { unreadIds, markRead, markUnread } = useAppState()
  const isMobile = useMediaQuery(MOBILE_QUERY)
  const headingRef = useRef<HTMLHeadingElement>(null)
  const item = announcements.find(a => a.id === announcementId)

  // Op mobiel is dit een nieuwe "pagina": zet de focus op de titel.
  // Op desktop blijft de focus in de lijst (lijst + detail naast elkaar).
  useEffect(() => {
    if (isMobile && !pageLoad.isInitial) headingRef.current?.focus()
  }, [announcementId, isMobile])

  if (!item) {
    return (
      <article className="c-card p-news-detail">
        <h2 ref={headingRef} tabIndex={-1} className="text-heading-md">
          Mededeling niet gevonden
        </h2>
        <p className="text-body-md">
          Deze mededeling bestaat niet (meer).{' '}
          <Link to="/mededelingen" className="c-link">
            Naar alle mededelingen
          </Link>
        </p>
      </article>
    )
  }

  const date = new Date(item.date)
  const isUnread = unreadIds.includes(item.id)

  return (
    <article className="p-news-detail" aria-labelledby="news-title">
      <div className="p-news-detail__head">
        <p className="text-overline text-subtle">
          {item.source} ·{' '}
          <time dateTime={item.date}>
            {relativeDay(date) ?? shortDate(date)}, {time(date)}
          </time>
        </p>
        <h2 id="news-title" ref={headingRef} tabIndex={-1} className="text-heading-lg">
          {item.title}
        </h2>
      </div>

      <div className="c-card p-news-detail__body">
        {item.body.map(paragraph => (
          <p key={paragraph} className="p-news-detail__paragraph">
            {paragraph}
          </p>
        ))}
      </div>

      {item.linkedLesson && (
        <p className="p-news-detail__lesson">
          <MapPin aria-hidden="true" />
          <span>
            <strong className="text-label-md-strong">{item.linkedLesson.title}</strong>
            <span className="text-body-sm text-subtle">{item.linkedLesson.meta}</span>
          </span>
        </p>
      )}

      <div className="p-news-detail__actions">
        <button
          type="button"
          className="c-button"
          onClick={() => (isUnread ? markRead(item.id) : markUnread(item.id))}
        >
          {isUnread ? 'Markeer als gelezen' : 'Markeer als ongelezen'}
        </button>
        {item.courseId && (
          <Link to={`/vakken/${item.courseId}`} className="c-link text-label-md">
            Naar {courseName(item.courseId)}
          </Link>
        )}
      </div>
    </article>
  )
}
