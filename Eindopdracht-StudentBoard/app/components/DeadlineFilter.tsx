import { Search, X } from 'lucide-react'
import { useId, type FormEvent, type RefObject } from 'react'
import { courses } from '~/lib/data'
import type { DeadlineStatus } from '~/types'
import './DeadlineFilter.css'
import './FormField.css'

export type StatusFilter = DeadlineStatus | 'alle'

type DeadlineFilterProps = {
  query: string
  status: StatusFilter
  courseId: string
  resultCount: number
  searchRef: RefObject<HTMLInputElement | null>
  onQueryChange: (query: string) => void
  onStatusChange: (status: StatusFilter) => void
  onCourseChange: (courseId: string) => void
}

/**
 * Filterformulier (Figma: Filter · <form role="search">).
 * Filtert meteen bij typen of kiezen; Enter verstuurt niets (preventDefault).
 *
 * PRESENTATIE §4 · form element dat iets doet: type="search" + 2 native <select>
 * (beter op smartphone), elk met een zichtbaar <label htmlFor>. De live region
 * onderaan zegt "4 deadlines gevonden" aan de screen reader.
 */
export function DeadlineFilter({
  query,
  status,
  courseId,
  resultCount,
  searchRef,
  onQueryChange,
  onStatusChange,
  onCourseChange,
}: DeadlineFilterProps) {
  const id = useId()

  function handleSubmit(event: FormEvent) {
    event.preventDefault()
  }

  function clearQuery() {
    onQueryChange('')
    searchRef.current?.focus()
  }

  return (
    <form role="search" className="c-deadline-filter" onSubmit={handleSubmit}>
      <div className="c-field c-deadline-filter__search">
        <label htmlFor={`${id}-q`} className="c-field__label">
          Zoek deadline
        </label>
        <div className="c-search-input">
          <Search className="c-search-input__icon" aria-hidden="true" />
          <input
            ref={searchRef}
            id={`${id}-q`}
            name="q"
            type="search"
            className="c-field__control c-search-input__control"
            placeholder="Vak of titel"
            autoComplete="off"
            value={query}
            onChange={event => onQueryChange(event.target.value)}
          />
          {query !== '' && (
            <button
              type="button"
              className="c-search-input__clear"
              aria-label="Zoekterm wissen"
              onClick={clearQuery}
            >
              <X className="icon-turn" aria-hidden="true" />
            </button>
          )}
        </div>
      </div>

      <div className="c-field">
        <label htmlFor={`${id}-status`} className="c-field__label">
          Status
        </label>
        <select
          id={`${id}-status`}
          name="status"
          className="c-field__control c-field__control--select"
          value={status}
          onChange={event => onStatusChange(event.target.value as StatusFilter)}
        >
          <option value="alle">Alle statussen</option>
          <option value="te-doen">Te doen</option>
          <option value="te-laat">Te laat</option>
          <option value="ingediend">Ingediend</option>
        </select>
      </div>

      <div className="c-field">
        <label htmlFor={`${id}-vak`} className="c-field__label">
          Vak
        </label>
        <select
          id={`${id}-vak`}
          name="vak"
          className="c-field__control c-field__control--select"
          value={courseId}
          onChange={event => onCourseChange(event.target.value)}
        >
          <option value="alle">Alle vakken</option>
          {courses.map(course => (
            <option key={course.id} value={course.id}>
              {course.name}
            </option>
          ))}
        </select>
      </div>

      {/* Live region: staat al in de DOM, enkel de tekst verandert (polite). */}
      <p className="c-deadline-filter__count text-body-sm text-subtle" aria-live="polite">
        {resultCount} {resultCount === 1 ? 'deadline' : 'deadlines'} gevonden
      </p>
    </form>
  )
}
