import { Megaphone } from 'lucide-react'

/** Desktop: rechts staat nog niets geselecteerd. (Op mobiel verborgen.) */
export default function MededelingenIndex() {
  return (
    <div className="p-news__empty">
      <Megaphone aria-hidden="true" />
      <p className="text-body-md text-subtle">Kies een mededeling om ze te lezen.</p>
    </div>
  )
}
