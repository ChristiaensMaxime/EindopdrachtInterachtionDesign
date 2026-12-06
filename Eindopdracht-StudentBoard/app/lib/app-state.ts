// State die over pagina's heen moet blijven (taken, gelezen mededelingen).
// Ze leeft in AppLayout en gaat via de Outlet-context naar de pagina's:
// gewone props via React Router, geen globale Context nodig.
import { useOutletContext } from 'react-router'
import type { Task } from '~/types'

export type AppState = {
  tasks: Task[]
  toggleTask: (taskId: string) => void
  addTask: (task: Omit<Task, 'id' | 'done'>) => void
  unreadIds: string[]
  markRead: (announcementId: string) => void
  markUnread: (announcementId: string) => void
}

export function useAppState() {
  return useOutletContext<AppState>()
}

// Focus naar de h1 na een paginawissel, maar niet bij de eerste keer laden
// (les Accessibility). AppLayout zet dit op false na de eerste render.
export const pageLoad = { isInitial: true }
