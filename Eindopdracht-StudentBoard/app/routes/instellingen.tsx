import { Bell, Monitor } from 'lucide-react'
import { useId, type FormEvent } from 'react'
import { Card } from '~/components/Card'
import { PageHeader } from '~/components/PageHeader'
import { Switch } from '~/components/Switch'
import { useMediaQuery } from '~/hooks/useMediaQuery'
import { type Theme, updateSettings, useSettings } from '~/lib/settings'
import '~/components/FormField.css'
import './instellingen.css'

const THEMES: { value: Theme; label: string }[] = [
  { value: 'licht', label: 'Licht' },
  { value: 'donker', label: 'Donker' },
  { value: 'systeem', label: 'Systeem' },
]

/** Instellingen gelden meteen: er is geen "Opslaan"-knop nodig. */
export default function InstellingenPage() {
  const settings = useSettings()
  const systemReducesMotion = useMediaQuery('(prefers-reduced-motion: reduce)')
  const id = useId()

  // Volgt het systeem tot je de switch zelf omzet.
  const reduceMotion = settings.reduceMotion ?? systemReducesMotion

  function preventSubmit(event: FormEvent) {
    event.preventDefault()
  }

  return (
    <>
      <PageHeader overline="Weergave en meldingen" title="Instellingen" />
      <div className="p-settings">
        <Card title="Weergave" subtitle="Wijzigingen gelden meteen" icon={Monitor}>
          <form className="p-settings__form" onSubmit={preventSubmit}>
            {/* Thema met 3 opties = radio group, geen switch (les Focus on Forms) */}
            <fieldset className="p-settings__fieldset" aria-describedby={`${id}-theme-hint`}>
              <legend className="text-label-md-strong">Thema</legend>
              <div className="p-settings__radios">
                {THEMES.map(theme => (
                  <label key={theme.value} className="c-radio">
                    <input
                      type="radio"
                      name="theme"
                      value={theme.value}
                      className="c-radio__control"
                      checked={settings.theme === theme.value}
                      onChange={() => updateSettings({ theme: theme.value })}
                    />
                    <span className="text-label-md">{theme.label}</span>
                  </label>
                ))}
              </div>
              <p id={`${id}-theme-hint`} className="text-body-sm text-subtle">
                Systeem volgt de instelling van je besturingssysteem.
              </p>
            </fieldset>

            <hr className="p-settings__divider" />

            <Switch
              name="compact"
              label="Compacte weergave"
              description="Minder witruimte, meer items per kaart."
              checked={settings.compact}
              onChange={compact => updateSettings({ compact })}
            />
            <Switch
              name="reduceMotion"
              label="Animaties beperken"
              description={'Staat aan als je systeem "beweging verminderen" gebruikt.'}
              checked={reduceMotion}
              onChange={value => updateSettings({ reduceMotion: value })}
            />

            <hr className="p-settings__divider" />

            <div className="c-field p-settings__language">
              <label htmlFor={`${id}-language`} className="c-field__label">
                Taal
              </label>
              <select
                id={`${id}-language`}
                name="language"
                className="c-field__control c-field__control--select"
                value={settings.language}
                onChange={() => updateSettings({ language: 'nl' })}
                aria-describedby={`${id}-language-hint`}
              >
                <option value="nl">Nederlands</option>
                <option value="en" disabled>
                  English (binnenkort)
                </option>
              </select>
              <p id={`${id}-language-hint`} className="c-field__hint">
                Engels volgt later dit academiejaar.
              </p>
            </div>
          </form>
        </Card>

        <Card title="Meldingen" subtitle="Waarover wil je een melding krijgen?" icon={Bell}>
          <div className="p-settings__form">
            <Switch
              name="notifyDeadlines"
              label="Deadlines"
              description="Herinnering 24 u en 2 u voor een deadline."
              checked={settings.notifyDeadlines}
              onChange={value => updateSettings({ notifyDeadlines: value })}
            />
            <Switch
              name="notifyAnnouncements"
              label="Nieuwe mededelingen"
              description="Van docenten en het studentensecretariaat."
              checked={settings.notifyAnnouncements}
              onChange={value => updateSettings({ notifyAnnouncements: value })}
            />
            <Switch
              name="notifyRoomChanges"
              label="Lokaalwijzigingen"
              description="Meteen als een les van lokaal verandert."
              checked={settings.notifyRoomChanges}
              onChange={value => updateSettings({ notifyRoomChanges: value })}
            />
            <Switch
              name="notifyWeekly"
              label="Wekelijks overzicht"
              description="Elke maandag om 08:00 een samenvatting."
              checked={settings.notifyWeekly}
              onChange={value => updateSettings({ notifyWeekly: value })}
            />
          </div>
        </Card>
      </div>
    </>
  )
}
