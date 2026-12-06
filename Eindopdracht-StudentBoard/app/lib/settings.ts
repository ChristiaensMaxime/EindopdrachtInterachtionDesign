// Instellingen die bewaard blijven in localStorage.
// useSyncExternalStore leest een bron buiten React (hier localStorage) en
// rendert opnieuw als die verandert. Geen useEffect nodig om state te kopiëren.
import { useSyncExternalStore } from 'react'

export type Theme = 'licht' | 'donker' | 'systeem'

export type Settings = {
  theme: Theme
  compact: boolean
  /** null = volg het systeem (prefers-reduced-motion) */
  reduceMotion: boolean | null
  language: 'nl'
  notifyDeadlines: boolean
  notifyAnnouncements: boolean
  notifyRoomChanges: boolean
  notifyWeekly: boolean
}

export const defaultSettings: Settings = {
  theme: 'systeem',
  compact: false,
  reduceMotion: null,
  language: 'nl',
  notifyDeadlines: true,
  notifyAnnouncements: true,
  notifyRoomChanges: true,
  notifyWeekly: false,
}

const STORAGE_KEY = 'studieboard-settings'
const listeners = new Set<() => void>()
let cache: Settings | null = null

function read(): Settings {
  if (cache) return cache
  try {
    const stored = JSON.parse(localStorage.getItem(STORAGE_KEY) ?? '{}')
    cache = { ...defaultSettings, ...stored }
  } catch {
    cache = defaultSettings
  }
  return cache as Settings
}

function subscribe(listener: () => void) {
  listeners.add(listener)
  return () => listeners.delete(listener)
}

export function updateSettings(changes: Partial<Settings>) {
  cache = { ...read(), ...changes }
  localStorage.setItem(STORAGE_KEY, JSON.stringify(cache))
  listeners.forEach(listener => listener())
}

/** Tijdens de build (geen browser) gelden de standaardwaarden. */
export function useSettings() {
  return useSyncExternalStore(subscribe, read, () => defaultSettings)
}
