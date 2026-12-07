import { useEffect, useState, ViewTransition } from 'react'
import { Outlet, useMatches } from 'react-router'
import { AppBar, type BackLink } from '~/components/AppBar'
import { BottomBar } from '~/components/BottomBar'
import { Sidebar } from '~/components/Sidebar'
import { type AppState, pageLoad } from '~/lib/app-state'
import { initialTasks, openDeadlines, unreadAtStart } from '~/lib/data'
import { IN_PAGE } from '~/lib/transitions'
import type { Task } from '~/types'
import './AppLayout.css'

/**
 * Wat op elke pagina blijft staan: skip link, sidebar (desktop),
 * app bar + bottom bar (mobiel). De pagina zelf komt in <Outlet />.
 */
export default function AppLayout() {
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false)
  const [tasks, setTasks] = useState<Task[]>(initialTasks)
  const [unreadIds, setUnreadIds] = useState<string[]>(unreadAtStart)

  // Een detailpagina kan via `handle.back` een terugknop in de mobiele app bar zetten.
  const matches = useMatches()
  const back = matches
    .map(match => (match.handle as { back?: BackLink } | undefined)?.back)
    .filter(link => link !== undefined)
    .at(-1)

  // Na de eerste render: volgende paginawissels zetten de focus op de h1.
  useEffect(() => {
    pageLoad.isInitial = false
  }, [])

  const openDeadlineCount = openDeadlines().length

  const appState: AppState = {
    tasks,
    toggleTask(taskId) {
      setTasks(prev =>
        prev.map(task =>
          task.id === taskId ? { ...task, done: !task.done } : task,
        ),
      )
    },
    addTask(task) {
      setTasks(prev => [
        ...prev,
        { ...task, id: crypto.randomUUID(), done: false },
      ])
    },
    unreadIds,
    markRead(announcementId) {
      setUnreadIds(prev => prev.filter(id => id !== announcementId))
    },
    markUnread(announcementId) {
      setUnreadIds(prev =>
        prev.includes(announcementId) ? prev : [...prev, announcementId],
      )
    },
  }

  return (
    <div className="l-app" data-sidebar={sidebarCollapsed ? 'rail' : 'open'}>
      {/* PRESENTATIE §7: de eerste Tab toont deze skip link naar <main id="main">.
          Gewone <a href>, want het is een anker op dezelfde pagina, geen route. */}
      <a href="#main" className="skip-link">
        Naar de inhoud
      </a>

      <div className="l-app__sidebar">
        <Sidebar
          collapsed={sidebarCollapsed}
          onToggle={() => setSidebarCollapsed(prev => !prev)}
          openDeadlineCount={openDeadlineCount}
          unreadCount={unreadIds.length}
        />
      </div>

      <div className="l-app__mobile-only">
        <AppBar unreadCount={unreadIds.length} back={back} />
      </div>

      {/* Paginawissel: React Router zet navigaties zelf in een transition.
          "page" = de class waarop motion.css de animatie zet.
          Type "in-page" (filter, Week/Semester…): enkel de standaard cross-fade,
          anders schuift de hele pagina mee terwijl maar één kaart verandert.
          PRESENTATIE §6: een gewone setState animeert niet, daarom startTransition
          (lib/transitions.ts). De timings staan in styles/motion.css. */}
      <ViewTransition default={{ [IN_PAGE]: 'auto', default: 'page' }}>
        <main id="main" className="l-app__main">
          <Outlet context={appState} />
        </main>
      </ViewTransition>

      <div className="l-app__mobile-only">
        <BottomBar openDeadlineCount={openDeadlineCount} />
      </div>
    </div>
  )
}
