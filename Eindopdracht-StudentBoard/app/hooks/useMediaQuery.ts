import { useSyncExternalStore } from 'react'

/**
 * true als de media query nu klopt, bv. useMediaQuery('(width < 48rem)').
 * matchMedia is een bron buiten React: useSyncExternalStore luistert ernaar.
 */
export function useMediaQuery(query: string) {
  return useSyncExternalStore(
    callback => {
      const list = window.matchMedia(query)
      list.addEventListener('change', callback)
      return () => list.removeEventListener('change', callback)
    },
    () => window.matchMedia(query).matches,
    () => false,
  )
}

/** Mobiel = smaller dan 48rem (768px), zoals de Mobile-pagina in Figma. */
export const MOBILE_QUERY = '(width < 48rem)'
