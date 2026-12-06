import { Cloud, Code, Cpu, Layers, Network, PenTool } from 'lucide-react'
import type { CourseIcon as CourseIconName } from '~/types'
import './CourseIcon.css'

const ICONS = {
  'pen-tool': PenTool,
  layers: Layers,
  cloud: Cloud,
  cpu: Cpu,
  code: Code,
  network: Network,
}

/** Decoratief icoon per vak (de naam staat altijd als tekst ernaast). */
export function CourseIcon({ name, size = 'md' }: { name: CourseIconName; size?: 'md' | 'lg' }) {
  const Icon = ICONS[name]
  return (
    <span className={`c-course-icon c-course-icon--${size}`}>
      <Icon aria-hidden="true" />
    </span>
  )
}
