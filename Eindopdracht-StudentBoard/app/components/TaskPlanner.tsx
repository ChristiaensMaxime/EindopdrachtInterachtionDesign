import { CircleCheck, PenLine } from 'lucide-react'
import { useState } from 'react'
import { Card } from '~/components/Card'
import { ProgressBar } from '~/components/ProgressBar'
import { TaskItem } from '~/components/TaskItem'
import { useAppState } from '~/lib/app-state'
import type { Task } from '~/types'
import './TaskPlanner.css'

/**
 * Interactie 1: taak afvinken.
 * Trigger: klik/tik op de rij of Space op de checkbox.
 * Rules: "x van y klaar" en de balk worden berekend uit de takenlijst.
 * Feedback: vinkje tekent in, titel streept door, balk schuift, live region.
 * Loops & modes: alles klaar → "Alles klaar voor vandaag" i.p.v. de balk.
 *
 * PRESENTATIE §5: de visuele feedback zit in TaskItem.css (scale, vinkje tekenen,
 * doorstrepen via :has(:checked)). Opnieuw klikken = taak terug open.
 */
export function TaskPlanner() {
  const { tasks, toggleTask } = useAppState()
  const [message, setMessage] = useState('')

  // Berekend tijdens het renderen, geen extra state.
  const doneCount = tasks.filter(task => task.done).length
  const allDone = tasks.length > 0 && doneCount === tasks.length

  function handleToggle(task: Task) {
    toggleTask(task.id)
    // De nieuwe telling zelf uitrekenen: `tasks` is nog de oude snapshot.
    const newDoneCount = task.done ? doneCount - 1 : doneCount + 1
    const action = task.done ? 'weer open' : 'afgevinkt'
    setMessage(`${task.title} ${action}, ${newDoneCount} van ${tasks.length} klaar.`)
  }

  return (
    <Card
      title="Vandaag plannen"
      subtitle={`${doneCount} van ${tasks.length} klaar`}
      icon={PenLine}
      className="c-task-planner"
    >
      {allDone ? (
        <p className="c-task-planner__done text-label-md">
          Alles klaar voor vandaag
        </p>
      ) : (
        <ProgressBar value={doneCount} max={tasks.length} />
      )}

      <ul className="c-task-planner__list">
        {tasks.map(task => (
          <TaskItem key={task.id} task={task} onToggle={handleToggle} />
        ))}
      </ul>

      {/* Live region staat altijd in de DOM; enkel de tekst verandert. */}
      <p className="c-task-planner__feedback" role="status">
        {message && (
          <>
            {/* key = de boodschap: nieuwe boodschap → nieuw icoon → de pop speelt opnieuw */}
            <CircleCheck key={message} className="icon-pop" aria-hidden="true" />
            {message}
          </>
        )}
      </p>
    </Card>
  )
}
