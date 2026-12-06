import {
  ArrowRight,
  BookOpen,
  Calendar,
  ChevronLeft,
  ClipboardCheck,
  Clock,
  MapPin,
  Megaphone,
  PenLine,
  TrendingUp,
  User,
} from 'lucide-react'
import { Link, useParams } from 'react-router'
import { Card } from '~/components/Card'
import { CardLink } from '~/components/CardLink'
import { CourseIcon } from '~/components/CourseIcon'
import { DeadlineItem } from '~/components/DeadlineItem'
import { PageHeader } from '~/components/PageHeader'
import { ProgressBar } from '~/components/ProgressBar'
import { ScheduleItem } from '~/components/ScheduleItem'
import { Tag } from '~/components/Tag'
import { useAppState } from '~/lib/app-state'
import {
  announcements,
  deadlines,
  deadlineStatus,
  getCourse,
  NOW,
  schedule,
  sortDeadlines,
  student,
} from '~/lib/data'
import { addDays, ago, DAYS_LONG, MONTHS_SHORT, startOfWeek, toMinutes } from '~/lib/dates'
import type { Course } from '~/types'
import './vak-detail.css'

// Mobiel: terugknop in de app bar (zie AppLayout).
export const handle = { back: { to: '/vakken', label: 'Vakken' } }

const nowMinutes = NOW.getHours() * 60 + NOW.getMinutes()
const todayIndex = (NOW.getDay() + 6) % 7

export default function VakDetailPage() {
  const { courseId } = useParams()
  const course = courseId ? getCourse(courseId) : undefined

  // Bestaat het vak niet in de mock data: nette melding, geen crash.
  if (!course) {
    return (
      <>
        <PageHeader title="Vak niet gevonden" />
        <p className="text-body-md">
          Dit vak staat niet in je traject.{' '}
          <Link to="/vakken" className="c-link">
            Bekijk al je vakken
          </Link>
        </p>
      </>
    )
  }

  return (
    <>
      <PageHeader
        before={
          <Link to="/vakken" className="c-link text-label-md p-course__back">
            <ChevronLeft aria-hidden="true" />
            Alle vakken
          </Link>
        }
        icon={<CourseIcon name={course.icon} size="lg" />}
        title={course.name}
        titleAddon={
          <span className="p-course__tags">
            <Tag>{course.year}e jaar</Tag>
            <Tag tone="brand">
              {course.credits} <abbr title="studiepunten">SP</abbr>
            </Tag>
          </span>
        }
        after={
          <p className="text-body-md text-subtle">
            Semester {student.semester} · docent {course.teacher} · {course.moment} in{' '}
            {course.room}
          </p>
        }
      />
      <div className="p-course">
        <div className="p-course__main">
          <CourseDeadlines course={course} />
          <CourseLessons course={course} />
          <CourseAnnouncements course={course} />
        </div>
        <div className="p-course__aside">
          <AboutCourse course={course} />
          <CourseProgress course={course} />
          {course.materials.length > 0 && <CourseMaterials course={course} />}
        </div>
      </div>
    </>
  )
}

function CourseDeadlines({ course }: { course: Course }) {
  const items = sortDeadlines(deadlines.filter(d => d.courseId === course.id))
  const done = items.filter(d => deadlineStatus(d) === 'ingediend').length

  return (
    <Card
      title="Deadlines"
      subtitle={`${items.length - done} open · ${done} ingediend`}
      icon={ClipboardCheck}
    >
      {items.length > 0 ? (
        <ul className="c-deadline-list">
          {items.map(deadline => (
            <DeadlineItem key={deadline.id} deadline={deadline} linked={false} />
          ))}
        </ul>
      ) : (
        <p className="text-body-md text-subtle">Geen deadlines voor dit vak.</p>
      )}
    </Card>
  )
}

function CourseLessons({ course }: { course: Course }) {
  const lessons = schedule
    .filter(lesson => lesson.courseId === course.id)
    .sort((a, b) => a.day - b.day || toMinutes(a.start) - toMinutes(b.start))
  const monday = startOfWeek(NOW)
  const days = [...new Set(lessons.map(lesson => lesson.day))]

  return (
    <Card
      title="Lessen deze week"
      subtitle={`Lesweek ${student.lesweek}`}
      icon={Calendar}
      action={<CardLink to="/lesrooster">Rooster</CardLink>}
    >
      <div className="p-course__days">
        {days.map(day => {
          const date = addDays(monday, day)
          const isToday = day === todayIndex
          return (
            <div key={day} className="p-course__day">
              <h3 className="text-overline text-subtle">
                {DAYS_LONG[date.getDay()]} {date.getDate()} {MONTHS_SHORT[date.getMonth()]}
                {isToday && ' · vandaag'}
              </h3>
              <ol className="c-schedule-list">
                {lessons
                  .filter(lesson => lesson.day === day)
                  .map(lesson => (
                    <ScheduleItem
                      key={lesson.id}
                      lesson={lesson}
                      showTopic
                      isNow={
                        isToday &&
                        toMinutes(lesson.start) <= nowMinutes &&
                        nowMinutes < toMinutes(lesson.end)
                      }
                    />
                  ))}
              </ol>
            </div>
          )
        })}
      </div>
    </Card>
  )
}

function CourseAnnouncements({ course }: { course: Course }) {
  const { unreadIds } = useAppState()
  const items = announcements.filter(a => a.courseId === course.id)
  if (items.length === 0) return null

  return (
    <Card title="Mededelingen" subtitle={`Van ${course.teacher}`} icon={Megaphone}>
      <ul className="p-course__announcements">
        {items.map(item => (
          <li key={item.id}>
            <Link
              to={`/mededelingen/${item.id}`}
              className="p-course__announcement"
              data-unread={unreadIds.includes(item.id)}
            >
              <span className="text-label-md">{item.title}</span>
              <span className="text-body-sm text-subtle">{ago(new Date(item.date))}</span>
            </Link>
          </li>
        ))}
      </ul>
    </Card>
  )
}

function AboutCourse({ course }: { course: Course }) {
  const facts = [
    { label: 'Docent', value: course.teacher, Icon: User },
    { label: 'Lesmoment', value: course.momentLong, Icon: Clock },
    { label: 'Lokaal', value: course.room, Icon: MapPin },
    { label: 'Evaluatie', value: course.evaluation, Icon: PenLine },
  ]

  return (
    <Card title="Over het vak" icon={BookOpen}>
      <dl className="p-course__facts">
        {facts.map(({ label, value, Icon }) => (
          <div key={label}>
            <Icon aria-hidden="true" />
            <dt className="text-body-sm text-subtle">{label}</dt>
            <dd className="text-label-md">{value}</dd>
          </div>
        ))}
      </dl>
    </Card>
  )
}

function CourseProgress({ course }: { course: Course }) {
  const items = deadlines.filter(d => d.courseId === course.id)
  const done = items.filter(d => deadlineStatus(d) === 'ingediend').length

  return (
    <Card title="Voortgang" subtitle="Tussentijdse score" icon={TrendingUp}>
      <p className="p-course__score">
        {course.score !== null ? (
          <>
            <span className="text-display">{course.score}</span>
            <span className="text-heading-sm text-subtle">/ 20</span>
          </>
        ) : (
          <span className="text-body-md text-subtle">Nog geen score</span>
        )}
      </p>
      <div className="p-course__progress">
        <p className="p-course__progress-labels">
          <span className="text-label-md">Opdrachten ingediend</span>
          <span className="text-label-md-strong">
            {done} / {items.length}
          </span>
        </p>
        <ProgressBar value={done} max={items.length} />
      </div>
    </Card>
  )
}

function CourseMaterials({ course }: { course: Course }) {
  return (
    <Card title="Cursusmateriaal" icon={ArrowRight}>
      <ul className="p-course__materials">
        {course.materials.map(material => (
          <li key={material.id}>
            {/* Extern = gewone <a href>, opent in een nieuw tabblad (en zegt dat). */}
            <a href={material.href} target="_blank" rel="noreferrer" className="p-course__material">
              <span>
                <span className="p-course__material-label text-label-md">{material.label}</span>
                <span className="text-body-sm text-subtle">{material.meta}</span>
                <span className="visually-hidden"> (opent in een nieuw tabblad)</span>
              </span>
              <ArrowRight className="icon-forward" aria-hidden="true" />
            </a>
          </li>
        ))}
      </ul>
    </Card>
  )
}
