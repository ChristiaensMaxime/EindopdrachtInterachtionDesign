import { MapPin } from 'lucide-react'
import { LESSON_TYPE } from '~/components/ScheduleItem'
import { courseName, NOW } from '~/lib/data'
import { time, toMinutes } from '~/lib/dates'
import type { Lesson } from '~/types'
import './TimeGrid.css'

export const DAY_START = 8 * 60 // 08:00
export const DAY_END = 17 * 60 // 17:00
const SLOT = 15 // 1 rij = 1 kwartier
const HOURS = Array.from({ length: (DAY_END - DAY_START) / 60 + 1 }, (_, i) => 8 + i)

/** Rij in het CSS grid: 08:00 = rij 1, 08:15 = rij 2, … */
function rowFor(minutes: number) {
  return (minutes - DAY_START) / SLOT + 1
}

const nowMinutes = NOW.getHours() * 60 + NOW.getMinutes()
const nowInRange = nowMinutes >= DAY_START && nowMinutes <= DAY_END
/** Positie van de "nu"-lijn in % van de dag */
const nowPercent = ((nowMinutes - DAY_START) / (DAY_END - DAY_START)) * 100

/** Uurlabels links van het rooster (decoratief: elke les heeft haar tijd als tekst). */
export function TimeGutter({ showNow }: { showNow: boolean }) {
  return (
    <div className="c-time-grid__gutter" aria-hidden="true">
      {HOURS.map(hour => (
        <span
          key={hour}
          className={`c-time-grid__hour ${hour * 60 === DAY_END ? 'c-time-grid__hour--last' : ''}`}
          style={{ '--row': rowFor(hour * 60) } as React.CSSProperties}
        >
          {String(hour).padStart(2, '0')}:00
        </span>
      ))}
      {showNow && nowInRange && (
        <span
          className="c-time-grid__now-label"
          style={{ '--now': `${nowPercent}%` } as React.CSSProperties}
        >
          {time(NOW)}
        </span>
      )}
    </div>
  )
}

type DayColumnProps = {
  lessons: Lesson[]
  isToday: boolean
  /** Naam van de lijst voor screen readers, bv. "Donderdag 3 december" */
  label: string
}

/** Eén dag: lessen op hun plaats in een grid van kwartieren. */
export function DayColumn({ lessons, isToday, label }: DayColumnProps) {
  return (
    <div className="c-time-grid__day" data-today={isToday}>
      <ol className="c-time-grid__lessons" aria-label={label}>
        {lessons.map(lesson => {
          const start = toMinutes(lesson.start)
          const end = toMinutes(lesson.end)
          const isNow = isToday && start <= nowMinutes && nowMinutes < end
          const { label: typeLabel, Icon } = LESSON_TYPE[lesson.type]
          const isShort = end - start <= 60

          return (
            <li
              key={lesson.id}
              className="c-lesson-block"
              data-type={lesson.type}
              data-now={isNow}
              style={
                {
                  '--start': rowFor(start),
                  '--end': rowFor(end),
                } as React.CSSProperties
              }
            >
              <span className="c-lesson-block__time text-label-sm-strong">
                <time>{lesson.start}</time> – <time>{lesson.end}</time>
              </span>
              <span className="c-lesson-block__title text-label-md-strong">
                {courseName(lesson.courseId)}
                {lesson.type === 'test' && ' · test'}
                {isNow && <span className="visually-hidden"> (nu bezig)</span>}
              </span>
              {!isShort && lesson.type !== 'test' && (
                <span className="c-lesson-block__meta">
                  <span>
                    <Icon aria-hidden="true" />
                    {typeLabel}
                  </span>
                  <span>
                    <MapPin aria-hidden="true" />
                    <span className="visually-hidden">lokaal </span>
                    {lesson.room}
                  </span>
                </span>
              )}
              {(isShort || lesson.type === 'test') && (
                <span className="visually-hidden">
                  {typeLabel}, lokaal {lesson.room}
                </span>
              )}
            </li>
          )
        })}
      </ol>
      {isToday && nowInRange && (
        <span
          className="c-time-grid__now-line"
          aria-hidden="true"
          style={{ '--now': `${nowPercent}%` } as React.CSSProperties}
        />
      )}
    </div>
  )
}
