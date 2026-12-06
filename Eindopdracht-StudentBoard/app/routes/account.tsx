import { GraduationCap } from 'lucide-react'
import { useId, useRef, useState, type ChangeEvent } from 'react'
import { Avatar } from '~/components/Avatar'
import { Card } from '~/components/Card'
import { PageHeader } from '~/components/PageHeader'
import { student } from '~/lib/data'
import { relativeDay, shortDate, time } from '~/lib/dates'
import '~/components/AddTaskDialog.css'
import './account.css'

export default function AccountPage() {
  const { studiepunten } = student
  const earned = studiepunten.perJaar.reduce((sum, year) => sum + year.behaald, 0)
  const lastLogin = new Date(student.laatstAangemeld)

  const facts = [
    { label: 'Opleiding', value: student.opleiding },
    { label: 'Traject', value: student.traject },
    { label: 'Academiejaar', value: student.academiejaar },
    {
      label: 'Studiepunten',
      value: `${earned} van ${studiepunten.totaal} behaald · ${studiepunten.opgenomenDitJaar} opgenomen dit jaar`,
    },
    { label: 'Trajectbegeleider', value: student.trajectbegeleider },
  ]

  return (
    <>
      <PageHeader overline="Profiel en traject" title="Account" />
      <div className="p-account">
        <ProfileCard />

        <Card title="Opleiding en traject" icon={GraduationCap}>
          <dl className="p-account__facts">
            {facts.map(fact => (
              <div key={fact.label}>
                <dt className="text-body-md text-subtle">{fact.label}</dt>
                <dd className="text-label-md-strong">{fact.value}</dd>
              </div>
            ))}
          </dl>
        </Card>

        <SessionCard lastLogin={`${relativeDay(lastLogin) ?? shortDate(lastLogin)} om ${time(lastLogin)}`} />
      </div>
    </>
  )
}

function ProfileCard() {
  const fileRef = useRef<HTMLInputElement>(null)
  const [message, setMessage] = useState('')
  const id = useId()

  function handleFile(event: ChangeEvent<HTMLInputElement>) {
    const file = event.target.files?.[0]
    if (file) setMessage(`${file.name} gekozen. In deze demo wordt de foto niet opgeslagen.`)
  }

  return (
    <Card title="Profiel" hideHeader>
      <div className="p-account__profile">
        <Avatar size="lg" />
        <div className="p-account__name">
          <p className="text-heading-md">{student.naam}</p>
          <p className="text-body-md text-subtle">{student.email}</p>
        </div>
        {/* Een echte file input, visueel verborgen; de knop opent hem. */}
        <input
          ref={fileRef}
          id={id}
          type="file"
          name="photo"
          accept="image/*"
          className="visually-hidden"
          tabIndex={-1}
          onChange={handleFile}
        />
        <button type="button" className="c-button" onClick={() => fileRef.current?.click()}>
          Profielfoto wijzigen
        </button>
      </div>
      <p className="text-body-sm text-subtle" role="status">
        {message}
      </p>
    </Card>
  )
}

function SessionCard({ lastLogin }: { lastLogin: string }) {
  const dialogRef = useRef<HTMLDialogElement>(null)
  const [message, setMessage] = useState('')
  const id = useId()

  function confirmLogout() {
    dialogRef.current?.close()
    setMessage('In deze demo blijf je aangemeld: er is geen echte login.')
  }

  return (
    <Card title="Sessie" hideHeader>
      <div className="p-account__session">
        <div>
          <p className="text-label-md-strong">Aangemeld op dit toestel</p>
          <p className="text-body-sm text-subtle">Laatst aangemeld: {lastLogin}</p>
        </div>
        <button
          type="button"
          className="c-button c-button--danger"
          onClick={() => dialogRef.current?.showModal()}
        >
          Afmelden
        </button>
      </div>
      <p className="text-body-sm text-subtle" role="status">
        {message}
      </p>

      {/* Verwijderen of afmelden vraagt een bevestiging. */}
      <dialog ref={dialogRef} className="c-dialog" aria-labelledby={`${id}-title`}>
        <div className="c-dialog__form">
          <h2 id={`${id}-title`} className="text-heading-md">
            Afmelden?
          </h2>
          <p className="text-body-md">Je moet daarna opnieuw aanmelden op dit toestel.</p>
          <div className="c-dialog__actions">
            <button type="button" className="c-button" onClick={() => dialogRef.current?.close()}>
              Annuleren
            </button>
            <button type="button" className="c-button c-button--danger" onClick={confirmLogout}>
              Afmelden
            </button>
          </div>
        </div>
      </dialog>
    </Card>
  )
}
