// Datums in het Nederlands. Vaste lijsten in plaats van Intl,
// zodat de korte vormen exact overeenkomen met het design ("wo", "dec").
import { NOW } from '~/lib/data'

export const DAYS_SHORT = ['zo', 'ma', 'di', 'wo', 'do', 'vr', 'za']
export const DAYS_LONG = [
  'zondag',
  'maandag',
  'dinsdag',
  'woensdag',
  'donderdag',
  'vrijdag',
  'zaterdag',
]
export const MONTHS_SHORT = [
  'jan',
  'feb',
  'mrt',
  'apr',
  'mei',
  'jun',
  'jul',
  'aug',
  'sep',
  'okt',
  'nov',
  'dec',
]
export const MONTHS_LONG = [
  'januari',
  'februari',
  'maart',
  'april',
  'mei',
  'juni',
  'juli',
  'augustus',
  'september',
  'oktober',
  'november',
  'december',
]

const MS_PER_DAY = 24 * 60 * 60 * 1000

function startOfDay(date: Date) {
  return new Date(date.getFullYear(), date.getMonth(), date.getDate())
}

/** Aantal kalenderdagen van a naar b (negatief = b ligt vóór a). */
export function dayDiff(a: Date, b: Date) {
  return Math.round(
    (startOfDay(b).getTime() - startOfDay(a).getTime()) / MS_PER_DAY,
  )
}

export function addDays(date: Date, days: number) {
  const copy = new Date(date)
  copy.setDate(copy.getDate() + days)
  return copy
}

/** Maandag van de week waarin de datum valt. */
export function startOfWeek(date: Date) {
  const day = (date.getDay() + 6) % 7 // maandag = 0
  return startOfDay(addDays(date, -day))
}

export function time(date: Date) {
  const h = String(date.getHours()).padStart(2, '0')
  const m = String(date.getMinutes()).padStart(2, '0')
  return `${h}:${m}`
}

/** "di 8 dec" */
export function shortDate(date: Date) {
  return `${DAYS_SHORT[date.getDay()]} ${date.getDate()} ${MONTHS_SHORT[date.getMonth()]}`
}

/** "donderdag 3 december" */
export function longDate(date: Date) {
  return `${DAYS_LONG[date.getDay()]} ${date.getDate()} ${MONTHS_LONG[date.getMonth()]}`
}

/** "vandaag", "morgen", "gisteren" of null */
export function relativeDay(date: Date) {
  const diff = dayDiff(NOW, date)
  if (diff === 0) return 'vandaag'
  if (diff === 1) return 'morgen'
  if (diff === -1) return 'gisteren'
  return null
}

/** Voor de meta-regel van een deadline, bv. "morgen, 12:00". */
export function dueLabel(due: Date) {
  const relative = relativeDay(due)
  if (relative) return `${relative}, ${time(due)}`
  return `${shortDate(due)}, ${time(due)}`
}

/** "1 dag te laat" */
export function daysLateLabel(due: Date) {
  const days = Math.max(1, dayDiff(due, NOW))
  return `${days} ${days === 1 ? 'dag' : 'dagen'} te laat`
}

/** "gisteren 23:59 · 1 dag te laat" */
export function lateLabel(due: Date) {
  const when = relativeDay(due) ?? shortDate(due)
  return `${when} ${time(due)} · ${daysLateLabel(due)}`
}

/** Kort: "morgen 12:00" of "vr 11 dec" (zonder uur) */
export function shortDueLabel(due: Date) {
  const relative = relativeDay(due)
  return relative ? `${relative} ${time(due)}` : shortDate(due)
}

/** Voor mededelingen: "1 u geleden", "gisteren" of "ma 30 nov". */
export function ago(date: Date) {
  const minutes = Math.round((NOW.getTime() - date.getTime()) / 60000)
  if (dayDiff(date, NOW) === 0) {
    if (minutes < 60) return `${minutes} min geleden`
    return `${Math.round(minutes / 60)} u geleden`
  }
  return relativeDay(date) ?? shortDate(date)
}

/** "08:45" → minuten sinds middernacht */
export function toMinutes(hhmm: string) {
  const [h, m] = hhmm.split(':').map(Number)
  return h * 60 + m
}

/** Komma als decimaalteken: 17.5 → "17,5" */
export function decimal(value: number) {
  return value.toLocaleString('nl-BE', { maximumFractionDigits: 1 })
}

/** "donderdag 3 december" → "Donderdag 3 december" */
export function capitalize(text: string) {
  return text.charAt(0).toUpperCase() + text.slice(1)
}
