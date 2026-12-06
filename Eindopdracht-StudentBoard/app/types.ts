// De vorm van de mock data. TypeScript controleert zo dat elke component
// de velden gebruikt die echt bestaan.

export type CourseIcon = 'pen-tool' | 'layers' | 'cloud' | 'cpu' | 'code' | 'network'

export type Material = {
  id: string
  label: string
  meta: string
  href: string
}

export type Course = {
  id: string
  name: string
  year: number
  credits: number
  note: string
  teacher: string
  moment: string
  momentLong: string
  room: string
  icon: CourseIcon
  evaluation: string
  score: number | null
  scoreNote?: string
  status: 'bezig' | 'herkansing'
  materials: Material[]
}

export type Deadline = {
  id: string
  title: string
  courseId: string
  due: string
  submittedAt: string | null
}

export type DeadlineStatus = 'te-doen' | 'te-laat' | 'ingediend'

export type LessonType = 'les' | 'labo' | 'test'

export type Lesson = {
  id: string
  courseId: string
  /** 0 = maandag … 4 = vrijdag */
  day: number
  start: string
  end: string
  type: LessonType
  room: string
  topic?: string
  onlyThisWeek?: boolean
}

export type Task = {
  id: string
  title: string
  courseId: string
  minutes: number
  done: boolean
}

export type Announcement = {
  id: string
  title: string
  source: string
  courseId: string | null
  author: string
  date: string
  read: boolean
  body: string[]
  linkedLesson?: { title: string; meta: string }
}

export type ChartPoint = {
  id: string
  label: string
  long: string
  hours: number
}
