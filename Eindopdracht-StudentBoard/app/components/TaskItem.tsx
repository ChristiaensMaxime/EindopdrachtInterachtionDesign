import { useId } from 'react'
import { courseName } from '~/lib/data'
import type { Task } from '~/types'
import './TaskItem.css'

type TaskItemProps = {
  task: Task
  onToggle: (task: Task) => void
}

/**
 * Native checkbox + zichtbaar label. Het label omvat de hele rij,
 * dus klikken of tikken op de rij vinkt af; Space werkt via de checkbox.
 * De CSS stijlt op :checked, er is geen extra class nodig.
 */
export function TaskItem({ task, onToggle }: TaskItemProps) {
  const id = useId()

  return (
    <li>
      <label className="c-task" htmlFor={id}>
        <span className="c-task__box">
          <input
            id={id}
            name="taak"
            type="checkbox"
            className="c-task__checkbox"
            checked={task.done}
            onChange={() => onToggle(task)}
          />
          {/* pathLength="1": de lijn is "1 lang", dus dashoffset 1 → 0 tekent ze. */}
          <svg className="c-task__check" viewBox="0 0 20 20" aria-hidden="true">
            <path d="M5 10.5 8.5 14 15 6.5" pathLength="1" />
          </svg>
        </span>
        <span className="c-task__text">
          <span className="c-task__title">{task.title}</span>
          <span className="text-body-sm text-subtle">
            {courseName(task.courseId)} · {task.minutes} min
          </span>
        </span>
      </label>
    </li>
  )
}
