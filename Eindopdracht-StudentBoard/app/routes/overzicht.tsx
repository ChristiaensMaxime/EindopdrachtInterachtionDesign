import { Calendar, ClipboardCheck, Clock } from 'lucide-react'
import { AddTaskDialog } from '~/components/AddTaskDialog'
import { Card } from '~/components/Card'
import { CardLink } from '~/components/CardLink'
import { DeadlineItem } from '~/components/DeadlineItem'
import { NotificationsLink } from '~/components/NotificationsLink'
import { PageHeader } from '~/components/PageHeader'
import { ScheduleItem } from '~/components/ScheduleItem'
import { StudyPointsCard } from '~/components/StudyPointsCard'
import { TaskPlanner } from '~/components/TaskPlanner'
import { useAppState } from '~/lib/app-state'
import {
  courseName,
  deadlineStatus,
  NOW,
  openDeadlines,
  schedule,
  sortDeadlines,
  student,
} from '~/lib/data'
import {
  addDays,
  dayDiff,
  DAYS_LONG,
  DAYS_SHORT,
  longDate,
  MONTHS_LONG,
  toMinutes,
} from '~/lib/dates'
import './overzicht.css'

const nowMinutes = NOW.getHours() * 60 + NOW.getMinutes()
const todayIndex = (NOW.getDay() + 6) % 7 // maandag = 0

function greeting() {
  const hour = NOW.getHours()
  if (hour < 12) return 'Goedemorgen'
  if (hour < 18) return 'Goedemiddag'
  return 'Goedenavond'
}

export default function OverzichtPage() {
  const { unreadIds } = useAppState()

  return (
    <>
      <PageHeader
        overline={`${longDate(NOW)} · lesweek ${student.lesweek}`}
        title={`${greeting()}, ${student.voornaam}`}
        actions={
          <div className="p-overview__actions">
            <AddTaskDialog />
            <NotificationsLink unreadCount={unreadIds.length} />
          </div>
        }
      />
      <div className="p-overview">
        <DeadlinesThisWeekCard />
        <TodayCard />
        <StudyPointsCard />
        <TaskPlanner />
        <ExamsCard />
      </div>
    </>
  )
}

/** Vraag 1: wat moet ik deze week indienen? Te laat + alles van de komende 7 dagen. */
function DeadlinesThisWeekCard() {
  const weekEnd = addDays(NOW, 7)
  const items = sortDeadlines(
    openDeadlines().filter(deadline => new Date(deadline.due) <= weekEnd),
  )
  const lateCount = items.filter(d => deadlineStatus(d) === 'te-laat').length
  const todoCount = items.length - lateCount

  return (
    <Card
      title="Deze week indienen"
      subtitle={`${lateCount} te laat · ${todoCount} nog te doen`}
      icon={ClipboardCheck}
      action={<CardLink to="/deadlines">Alle deadlines</CardLink>}
      className="p-overview__deadlines"
    >
      {items.length > 0 ? (
        <ul className="c-deadline-list">
          {items.map(deadline => (
            <DeadlineItem key={deadline.id} deadline={deadline} />
          ))}
        </ul>
      ) : (
        <p className="text-body-md text-subtle">Niets in te dienen deze week.</p>
      )}
    </Card>
  )
}

/** Vraag 2: waar en wanneer is mijn volgende les? */
function TodayCard() {
  const today = schedule
    .filter(lesson => lesson.day === todayIndex)
    .sort((a, b) => toMinutes(a.start) - toMinutes(b.start))
  const upcoming = today.filter(lesson => toMinutes(lesson.end) > nowMinutes)
  const last = today.at(-1)

  const subtitle =
    today.length > 0
      ? `${today.length} lessen · laatste om ${last?.end}`
      : `Geen lessen op ${DAYS_LONG[NOW.getDay()]}`

  return (
    <Card
      title="Vandaag"
      subtitle={subtitle}
      icon={Calendar}
      action={<CardLink to="/lesrooster">Rooster</CardLink>}
    >
      {upcoming.length > 0 ? (
        <ol className="c-schedule-list">
          {upcoming.slice(0, 3).map(lesson => (
            <ScheduleItem
              key={lesson.id}
              lesson={lesson}
              isNow={
                toMinutes(lesson.start) <= nowMinutes &&
                nowMinutes < toMinutes(lesson.end)
              }
            />
          ))}
        </ol>
      ) : (
        <p className="text-body-md text-subtle">Geen lessen meer vandaag.</p>
      )}
    </Card>
  )
}

/** Countdown naar het eerste examen. */
function ExamsCard() {
  const examDate = new Date(student.eersteExamen.date)
  const days = dayDiff(NOW, examDate)
  const examLabel = `${courseName(student.eersteExamen.courseId)} · ${DAYS_SHORT[examDate.getDay()]} ${examDate.getDate()} ${MONTHS_LONG[examDate.getMonth()]}`

  return (
    <Card title="Examens" subtitle="Examenperiode januari" icon={Clock}>
      <p className="p-overview__countdown">
        <span className="text-display">{days}</span>
        <span className="text-heading-sm text-subtle">dagen</span>
        <span className="visually-hidden"> tot het eerste examen</span>
      </p>
      <div className="p-overview__exam">
        <p className="text-overline text-subtle">Eerste examen</p>
        <p className="text-label-md">
          <time dateTime={student.eersteExamen.date}>{examLabel}</time>
        </p>
      </div>
    </Card>
  )
}
