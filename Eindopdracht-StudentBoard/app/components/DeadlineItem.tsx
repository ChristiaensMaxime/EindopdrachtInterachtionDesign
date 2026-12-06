import { ChevronRight } from 'lucide-react'
import { Link } from 'react-router'
import { StatusBadge } from '~/components/StatusBadge'
import { YearTag } from '~/components/Tag'
import { deadlineStatus, getCourse } from '~/lib/data'
import { DAYS_SHORT, dueLabel, lateLabel, shortDate } from '~/lib/dates'
import type { Deadline } from '~/types'
import './DeadlineItem.css'

type DeadlineItemProps = {
  deadline: Deadline
  /** Link naar het vak. Uit op de vak-detailpagina zelf (geen link naar jezelf). */
  linked?: boolean
}

/**
 * Eén deadline: datumblok, titel, vak + wanneer, status.
 * De hele rij is een link (groot klikvlak); de chevron is de signifier.
 * Op smalle kaarten (container query) zakt de badge onder de titel.
 */
export function DeadlineItem({ deadline, linked = true }: DeadlineItemProps) {
  const status = deadlineStatus(deadline)
  const course = getCourse(deadline.courseId)
  const due = new Date(deadline.due)

  let when = dueLabel(due)
  if (status === 'te-laat') when = lateLabel(due)
  if (status === 'ingediend' && deadline.submittedAt) {
    when = `ingediend op ${shortDate(new Date(deadline.submittedAt))}`
  }

  const content = (
    <>
      <time className="c-deadline__date" dateTime={deadline.due}>
        <span className="c-deadline__weekday" aria-hidden="true">
          {DAYS_SHORT[due.getDay()]}
        </span>
        <span className="c-deadline__day" aria-hidden="true">
          {due.getDate()}
        </span>
        <span className="visually-hidden">{shortDate(due)}: </span>
      </time>
      <span className="c-deadline__text">
        <span className="c-deadline__title-row">
          <span className="c-deadline__title">{deadline.title}</span>
          {course && course.year === 1 && <YearTag year={1} />}
        </span>
        <span className="c-deadline__meta">
          <span>{course?.name ?? 'Onbekend vak'}</span>
          <span aria-hidden="true">·</span>
          <span className="c-deadline__when">{when}</span>
        </span>
      </span>
      <span className="c-deadline__status">
        <StatusBadge status={status} />
      </span>
      {linked && <ChevronRight className="c-deadline__chevron icon-forward" aria-hidden="true" />}
    </>
  )

  return (
    <li>
      {linked ? (
        <Link
          to={`/vakken/${deadline.courseId}`}
          className="c-deadline c-deadline--linked"
          data-status={status}
        >
          {content}
        </Link>
      ) : (
        <div className="c-deadline" data-status={status}>
          {content}
        </div>
      )}
    </li>
  )
}
