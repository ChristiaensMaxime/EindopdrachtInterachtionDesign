import type { ReactNode } from 'react'
import './ToggleGroup.css'

type ToggleOption<T extends string> = {
  value: T
  label: ReactNode
}

type ToggleGroupProps<T extends string> = {
  /** Naam van de groep voor screen readers, bv. "Periode" */
  label: string
  options: ToggleOption<T>[]
  value: T
  onChange: (value: T) => void
}

/**
 * Toggle buttons = contextuele weergave op dit scherm (les Focus on Forms),
 * bv. Week/Semester. Gewone <button>s met aria-pressed: Tab, Enter en Space
 * werken vanzelf, we beloven geen pijltjestoetsen (dus geen role="tab").
 */
export function ToggleGroup<T extends string>({
  label,
  options,
  value,
  onChange,
}: ToggleGroupProps<T>) {
  return (
    <div className="c-toggle-group" role="group" aria-label={label}>
      {options.map(option => (
        <button
          key={option.value}
          type="button"
          className="c-toggle-group__button"
          aria-pressed={option.value === value}
          onClick={() => onChange(option.value)}
        >
          {option.label}
        </button>
      ))}
    </div>
  )
}
