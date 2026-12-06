import { Clock, TriangleAlert } from 'lucide-react'
import type { Course } from '~/types'

/** "Bezig" of "Herkansing": icoon + tekst (+ waarschuwingskleur bij herkansing). */
export function CourseStatus({ status }: { status: Course['status'] }) {
  const isRetake = status === 'herkansing'
  const Icon = isRetake ? TriangleAlert : Clock
  return (
    <span className="c-course-status" data-status={status}>
      <Icon aria-hidden="true" />
      {isRetake ? 'Herkansing' : 'Bezig'}
    </span>
  )
}

/** "15 / 20", "8 / 20 (juni)" of een streepje als er nog geen score is. */
export function scoreText(course: Course) {
  if (course.score === null) return null
  const note = course.scoreNote ? ` (${course.scoreNote})` : ''
  return `${course.score} / 20${note}`
}
