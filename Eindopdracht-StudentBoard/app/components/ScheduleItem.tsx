import { FlaskConical, MapPin, PenLine, Presentation } from 'lucide-react'
import { Tag } from '~/components/Tag'
import { courseName } from '~/lib/data'
import type { Lesson, LessonType } from '~/types'
import './ScheduleItem.css'

export const LESSON_TYPE = {
  les: { label: 'Les', Icon: Presentation },
  labo: { label: 'Labo', Icon: FlaskConical },
  test: { label: 'Test', Icon: PenLine },
} satisfies Record<LessonType, unknown>

type ScheduleItemProps = {
  lesson: Lesson
  isNow?: boolean
  /** Toon het onderwerp (vak-detail) i.p.v. de vaknaam */
  showTopic?: boolean
}

/**
 * Eén les in een lijst. Type nooit enkel via kleur: icoon + woord.
 * <time> geeft de tijd ook in machineleesbare vorm.
 */
export function ScheduleItem({ lesson, isNow = false, showTopic = false }: ScheduleItemProps) {
  const { label, Icon } = LESSON_TYPE[lesson.type]
  const title = showTopic && lesson.topic ? lesson.topic : courseName(lesson.courseId)

  return (
    <li className="c-schedule-item" data-type={lesson.type} data-now={isNow}>
      <span className="c-schedule-item__time">
        <time className="text-label-md-strong">{lesson.start}</time>
        <time className="text-body-sm text-subtle">
          <span className="visually-hidden">tot </span>
          {lesson.end}
        </time>
      </span>
      <span className="c-schedule-item__bar" aria-hidden="true" />
      <span className="c-schedule-item__text">
        <span className="c-schedule-item__title-row">
          <span className="text-label-md-strong">{title}</span>
          {isNow && <Tag tone="brand">Nu bezig</Tag>}
        </span>
        <span className="c-schedule-item__meta">
          <span>
            <Icon aria-hidden="true" />
            {label}
          </span>
          <span>
            <MapPin aria-hidden="true" />
            <span className="visually-hidden">lokaal </span>
            {lesson.room}
          </span>
        </span>
      </span>
    </li>
  )
}
