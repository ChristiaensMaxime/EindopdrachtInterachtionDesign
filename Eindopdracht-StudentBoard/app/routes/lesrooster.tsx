import { ChevronLeft, ChevronRight } from 'lucide-react'
import { useState } from 'react'
import { DayColumn, TimeGutter } from '~/components/TimeGrid'
import { PageHeader } from '~/components/PageHeader'
import { Tag } from '~/components/Tag'
import { ToggleGroup } from '~/components/ToggleGroup'
import { MOBILE_QUERY, useMediaQuery } from '~/hooks/useMediaQuery'
import { getCourse, NOW, schedule, student } from '~/lib/data'
import { startInPageTransition } from '~/lib/transitions'
import {
  addDays,
  capitalize,
  DAYS_LONG,
  DAYS_SHORT,
  longDate,
  MONTHS_LONG,
  MONTHS_SHORT,
  startOfWeek,
  toMinutes,
} from '~/lib/dates'
import './lesrooster.css'

type View = 'dag' | 'week'

const todayIndex = (NOW.getDay() + 6) % 7 // maandag = 0
const WEEKDAYS = [0, 1, 2, 3, 4]
const ALL_DAYS = [0, 1, 2, 3, 4, 5, 6]

export default function LesroosterPage() {
  const isMobile = useMediaQuery(MOBILE_QUERY)
  const [chosenView, setChosenView] = useState<View>('week')
  const [weekOffset, setWeekOffset] = useState(0)
  const [selectedDay, setSelectedDay] = useState(todayIndex)

  // Op mobiel is er enkel plaats voor één dag (Figma Mobile · Lesrooster).
  const view: View = isMobile ? 'dag' : chosenView
  const monday = addDays(startOfWeek(NOW), weekOffset * 7)
  const sunday = addDays(monday, 6)
  const lesweek = student.lesweek + weekOffset

  // Lessen komen elke week terug; een test (onlyThisWeek) enkel in de huidige week.
  const weekLessons = schedule
    .filter(lesson => !lesson.onlyThisWeek || weekOffset === 0)
    .sort((a, b) => toMinutes(a.start) - toMinutes(b.start))
  const lessonsOn = (day: number) => weekLessons.filter(lesson => lesson.day === day)
  const isToday = (day: number) => weekOffset === 0 && day === todayIndex

  const firstYearCount = weekLessons.filter(
    lesson => getCourse(lesson.courseId)?.year === 1,
  ).length

  const range = isMobile
    ? `${monday.getDate()} ${MONTHS_SHORT[monday.getMonth()]} – ${sunday.getDate()} ${MONTHS_SHORT[sunday.getMonth()]}`
    : `${monday.getDate()} ${MONTHS_LONG[monday.getMonth()]} – ${sunday.getDate()} ${MONTHS_LONG[sunday.getMonth()]} ${sunday.getFullYear()}`

  function goToWeek(offset: number) {
    startInPageTransition(() => setWeekOffset(offset))
  }

  function goToToday() {
    startInPageTransition(() => {
      setWeekOffset(0)
      setSelectedDay(todayIndex)
    })
  }

  return (
    <>
      <PageHeader
        overline={`Lesweek ${lesweek} · ${range}`}
        title="Lesrooster"
        actions={
          <div className="p-schedule__actions">
            <button
              type="button"
              className="c-icon-button"
              aria-label="Vorige week"
              onClick={() => goToWeek(weekOffset - 1)}
            >
              <ChevronLeft className="icon-back" aria-hidden="true" />
            </button>
            <button
              type="button"
              className="c-button"
              onClick={goToToday}
            >
              Vandaag
            </button>
            <button
              type="button"
              className="c-icon-button"
              aria-label="Volgende week"
              onClick={() => goToWeek(weekOffset + 1)}
            >
              <ChevronRight className="icon-forward" aria-hidden="true" />
            </button>
            {!isMobile && (
              <ToggleGroup
                label="Weergave"
                value={chosenView}
                onChange={next => startInPageTransition(() => setChosenView(next))}
                options={[
                  { value: 'dag', label: 'Dag' },
                  { value: 'week', label: 'Week' },
                ]}
              />
            )}
          </div>
        }
      />

      {/* Meldt de nieuwe week aan een screen reader na Vorige/Volgende. */}
      <p className="visually-hidden" aria-live="polite">
        Lesweek {lesweek}, {range}
      </p>

      <section className="p-schedule c-time-grid" aria-labelledby="schedule-title">
        <h2 id="schedule-title" className="visually-hidden">
          {view === 'week' ? `Week van ${range}` : longDate(addDays(monday, selectedDay))}
        </h2>

        {view === 'week' ? (
          <div className="p-schedule__week">
            <div className="p-schedule__corner" />
            {WEEKDAYS.map(day => {
              const date = addDays(monday, day)
              return (
                <div key={day} className="p-schedule__day-header" data-today={isToday(day)}>
                  <span className="text-overline">{DAYS_SHORT[date.getDay()]}</span>
                  <span className="text-heading-sm">
                    {date.getDate()} {MONTHS_SHORT[date.getMonth()]}
                  </span>
                  {isToday(day) && <span className="text-label-sm">Vandaag</span>}
                </div>
              )
            })}
            <TimeGutter showNow={weekOffset === 0} />
            {WEEKDAYS.map(day => (
              <DayColumn
                key={day}
                lessons={lessonsOn(day)}
                isToday={isToday(day)}
                label={longDate(addDays(monday, day))}
              />
            ))}
          </div>
        ) : (
          <div className="p-schedule__day-view">
            <div className="p-schedule__strip" role="group" aria-label="Kies een dag">
              {ALL_DAYS.map(day => {
                const date = addDays(monday, day)
                const count = lessonsOn(day).length
                return (
                  <button
                    key={day}
                    type="button"
                    className="p-schedule__strip-day"
                    aria-pressed={day === selectedDay}
                    data-today={isToday(day)}
                    onClick={() => setSelectedDay(day)}
                  >
                    <span className="text-label-sm" aria-hidden="true">
                      {DAYS_SHORT[date.getDay()]}
                    </span>
                    <span className="text-heading-sm" aria-hidden="true">
                      {date.getDate()}
                    </span>
                    <span className="visually-hidden">
                      {DAYS_LONG[date.getDay()]} {date.getDate()}{' '}
                      {MONTHS_LONG[date.getMonth()]}, {count} lessen
                    </span>
                    {count > 0 && <span className="p-schedule__dot" aria-hidden="true" />}
                  </button>
                )
              })}
            </div>

            <div className="p-schedule__day-title">
              <h3 className="text-heading-sm">
                {capitalize(longDate(addDays(monday, selectedDay)))}
              </h3>
              <Tag tone="brand">{lessonsOn(selectedDay).length} lessen</Tag>
            </div>

            <div className="p-schedule__single">
              <TimeGutter showNow={isToday(selectedDay)} />
              <DayColumn
                lessons={lessonsOn(selectedDay)}
                isToday={isToday(selectedDay)}
                label={longDate(addDays(monday, selectedDay))}
              />
            </div>
          </div>
        )}

        <p className="text-body-sm text-subtle">
          Weekend: geen lessen · {weekLessons.length} lessen deze week, waarvan{' '}
          {firstYearCount} uit het 1e jaar
        </p>
      </section>
    </>
  )
}
