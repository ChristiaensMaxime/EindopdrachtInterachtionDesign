// Eén plek die de JSON importeert en getypeerd doorgeeft.
// Geen fetch en geen loaders: mock data wordt gewoon geïmporteerd (les React intro).
import announcementsJson from '~/data/announcements.json'
import coursesJson from '~/data/courses.json'
import deadlinesJson from '~/data/deadlines.json'
import scheduleJson from '~/data/schedule.json'
import studentJson from '~/data/student.json'
import studytimeJson from '~/data/studytime.json'
import tasksJson from '~/data/tasks.json'
import type {
  Announcement,
  Course,
  Deadline,
  DeadlineStatus,
  Lesson,
  Task,
} from '~/types'

export const student = studentJson
export const courses = coursesJson as Course[]
export const deadlines = deadlinesJson as Deadline[]
export const schedule = scheduleJson as Lesson[]
export const initialTasks = tasksJson as Task[]
export const announcements = announcementsJson as Announcement[]
export const studytime = studytimeJson

/** "Nu" ligt vast, zodat het dashboard er altijd uitziet zoals in Figma. */
export const NOW = new Date(student.now)

export function getCourse(courseId: string) {
  return courses.find(course => course.id === courseId)
}

/** De naam van een vak, of de id als het vak niet bestaat (geen crash). */
export function courseName(courseId: string) {
  return getCourse(courseId)?.name ?? courseId
}

/** Status wordt berekend, niet opgeslagen: ze hangt af van "nu". */
export function deadlineStatus(deadline: Deadline): DeadlineStatus {
  if (deadline.submittedAt) return 'ingediend'
  return new Date(deadline.due) < NOW ? 'te-laat' : 'te-doen'
}

export function openDeadlines() {
  return deadlines.filter(d => deadlineStatus(d) !== 'ingediend')
}

/** Te laat eerst, dan te doen op datum, dan ingediend (recentste eerst). */
export function sortDeadlines(list: Deadline[]) {
  const rank = { 'te-laat': 0, 'te-doen': 1, ingediend: 2 }
  return [...list].sort((a, b) => {
    const byStatus = rank[deadlineStatus(a)] - rank[deadlineStatus(b)]
    if (byStatus !== 0) return byStatus
    const byDate = new Date(a.due).getTime() - new Date(b.due).getTime()
    return deadlineStatus(a) === 'ingediend' ? -byDate : byDate
  })
}

export const unreadAtStart = announcements
  .filter(a => !a.read)
  .map(a => a.id)
