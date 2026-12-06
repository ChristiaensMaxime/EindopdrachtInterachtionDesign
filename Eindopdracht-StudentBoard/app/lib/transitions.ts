import { addTransitionType, startTransition } from 'react'

/**
 * Transition type voor een wissel op dezelfde pagina (filter, Week/Semester,
 * volgende week). De pagina-boundary in AppLayout kijkt naar dit type en speelt
 * dan geen paginawissel-animatie (les View transitions: addTransitionType).
 */
export const IN_PAGE = 'in-page'

/** Zoals startTransition, maar met het type "in-page" erbij. */
export function startInPageTransition(update: () => void) {
  startTransition(() => {
    addTransitionType(IN_PAGE)
    update()
  })
}
