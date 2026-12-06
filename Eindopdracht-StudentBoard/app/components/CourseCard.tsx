import { ClipboardCheck, Clock, MapPin, User } from 'lucide-react'
import { Link } from 'react-router'
import { CourseIcon } from '~/components/CourseIcon'
import { YearTag } from '~/components/Tag'
import { deadlines, deadlineStatus, sortDeadlines } from '~/lib/data'
import { daysLateLabel, shortDueLabel } from '~/lib/dates'
import type { Course } from '~/types'
import './CourseCard.css'

/** Eerstvolgende open deadline van een vak, als korte tekst. */
function nextDeadlineLabel(courseId: string) {
  const open = deadlines.filter(
    d => d.courseId === courseId && deadlineStatus(d) !== 'ingediend',
  )
  const next = sortDeadlines(open)[0]
  if (!next) return 'Geen open deadlines'

  const due = new Date(next.due)
  const when =
    deadlineStatus(next) === 'te-laat' ? daysLateLabel(due) : shortDueLabel(due)
  return `${next.title} · ${when}`
}

/**
 * Vakkaart. De titel is de link; een ::after-laag maakt de hele kaart
 * klikbaar, zonder een link rond alle inhoud (die zou erg lang voorgelezen worden).
 */
export function CourseCard({ course }: { course: Course }) {
  return (
    <li className="c-course-card">
      <div className="c-course-card__header">
        <CourseIcon name={course.icon} />
        <div className="c-course-card__heading">
          <h2 className="text-heading-sm">
            <Link to={`/vakken/${course.id}`} className="c-course-card__link">
              {course.name}
            </Link>
          </h2>
          <p className="text-body-sm text-subtle">
            {course.credits} <abbr title="studiepunten">SP</abbr> · {course.note}
          </p>
        </div>
        <YearTag year={course.year} />
      </div>

      <dl className="c-course-card__facts">
        <div>
          <dt>
            <User aria-hidden="true" />
            <span className="visually-hidden">Docent</span>
          </dt>
          <dd>{course.teacher}</dd>
        </div>
        <div>
          <dt>
            <Clock aria-hidden="true" />
            <span className="visually-hidden">Lesmoment</span>
          </dt>
          <dd>{course.moment}</dd>
        </div>
        <div>
          <dt>
            <MapPin aria-hidden="true" />
            <span className="visually-hidden">Lokaal</span>
          </dt>
          <dd>{course.room}</dd>
        </div>
      </dl>

      <p className="c-course-card__next text-body-sm text-subtle">
        <ClipboardCheck aria-hidden="true" />
        <span>
          <span className="visually-hidden">Volgende deadline: </span>
          {nextDeadlineLabel(course.id)}
        </span>
      </p>
    </li>
  )
}
