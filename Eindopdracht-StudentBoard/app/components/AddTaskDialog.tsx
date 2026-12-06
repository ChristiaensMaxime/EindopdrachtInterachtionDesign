import { Plus, X } from 'lucide-react'
import { useId, useRef, useState, type FormEvent } from 'react'
import { useAppState } from '~/lib/app-state'
import { courses } from '~/lib/data'
import './AddTaskDialog.css'
import './FormField.css'

/**
 * Knop "Taak toevoegen" + modale <dialog>.
 * showModal() geeft gratis: focus in de dialoog, Esc sluit, focus terug naar de knop.
 */
export function AddTaskDialog() {
  const { addTask } = useAppState()
  const dialogRef = useRef<HTMLDialogElement>(null)
  const formRef = useRef<HTMLFormElement>(null)
  const [titleError, setTitleError] = useState('')
  const [minutesError, setMinutesError] = useState('')
  const id = useId()

  function open() {
    setTitleError('')
    setMinutesError('')
    formRef.current?.reset()
    dialogRef.current?.showModal()
  }

  function close() {
    dialogRef.current?.close()
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const data = new FormData(event.currentTarget)
    const title = String(data.get('title')).trim()
    const minutes = Number(data.get('minutes'))

    // Eigen meldingen in plaats van de browserballon: ze staan inline onder het veld.
    const newTitleError = title === '' ? 'Geef je taak een naam.' : ''
    const minutesValid = minutes >= 5 && minutes <= 240 && minutes % 5 === 0
    const newMinutesError = minutesValid
      ? ''
      : 'Kies een duur tussen 5 en 240 minuten, in stappen van 5.'
    setTitleError(newTitleError)
    setMinutesError(newMinutesError)
    if (newTitleError || newMinutesError) return

    addTask({ title, courseId: String(data.get('courseId')), minutes })
    close()
  }

  return (
    <>
      <button type="button" className="c-button c-button--primary" onClick={open}>
        <Plus className="icon-turn" aria-hidden="true" />
        Taak toevoegen
      </button>

      <dialog ref={dialogRef} className="c-dialog" aria-labelledby={`${id}-title`}>
        <form ref={formRef} className="c-dialog__form" onSubmit={handleSubmit} noValidate>
          <div className="c-dialog__header">
            <h2 id={`${id}-title`} className="text-heading-md">
              Taak toevoegen
            </h2>
            <button
              type="button"
              className="c-icon-button"
              aria-label="Sluiten"
              onClick={close}
            >
              <X className="icon-turn" aria-hidden="true" />
            </button>
          </div>

          <div className="c-field">
            <label htmlFor={`${id}-name`} className="c-field__label">
              Wat wil je doen?
            </label>
            <input
              id={`${id}-name`}
              name="title"
              type="text"
              className="c-field__control"
              required
              maxLength={80}
              aria-invalid={titleError ? true : undefined}
              aria-describedby={titleError ? `${id}-error` : undefined}
              onChange={() => setTitleError('')}
            />
            {titleError && (
              <p id={`${id}-error`} className="c-field__error">
                {titleError}
              </p>
            )}
          </div>

          <div className="c-dialog__row">
            <div className="c-field">
              <label htmlFor={`${id}-course`} className="c-field__label">
                Vak
              </label>
              <select
                id={`${id}-course`}
                name="courseId"
                className="c-field__control c-field__control--select"
              >
                {courses.map(course => (
                  <option key={course.id} value={course.id}>
                    {course.name}
                  </option>
                ))}
              </select>
            </div>
            <div className="c-field c-field--narrow">
              <label htmlFor={`${id}-minutes`} className="c-field__label">
                Duur (min)
              </label>
              {/* min/max/step voorkomen fouten in plaats van ze te melden */}
              <input
                id={`${id}-minutes`}
                name="minutes"
                type="number"
                className="c-field__control"
                min={5}
                max={240}
                step={5}
                defaultValue={25}
                required
                aria-invalid={minutesError ? true : undefined}
                aria-describedby={minutesError ? `${id}-minutes-error` : undefined}
                onChange={() => setMinutesError('')}
              />
            </div>
          </div>
          {minutesError && (
            <p id={`${id}-minutes-error`} className="c-field__error">
              {minutesError}
            </p>
          )}

          <div className="c-dialog__actions">
            <button type="button" className="c-button" onClick={close}>
              Annuleren
            </button>
            <button type="submit" className="c-button c-button--primary">
              Taak toevoegen
            </button>
          </div>
        </form>
      </dialog>
    </>
  )
}
