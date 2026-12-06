import {
  isRouteErrorResponse,
  Links,
  Meta,
  Outlet,
  Scripts,
  ScrollRestoration,
} from 'react-router'

import type { Route } from './+types/root'
import { useSettings } from '~/lib/settings'
import './app.css'

export const links: Route.LinksFunction = () => [
  { rel: 'icon', href: '/favicon.svg', type: 'image/svg+xml' },
  { rel: 'preconnect', href: 'https://fonts.googleapis.com' },
  {
    rel: 'preconnect',
    href: 'https://fonts.gstatic.com',
    crossOrigin: 'anonymous',
  },
  {
    rel: 'stylesheet',
    href: 'https://fonts.googleapis.com/css2?family=Outfit:wght@400;500;600&display=swap',
  },
]

const THEME_ATTRIBUTE = { licht: 'light', donker: 'dark', systeem: undefined }

export function Layout({ children }: { children: React.ReactNode }) {
  const settings = useSettings()

  // Instellingen als attributen op <html>: CSS wisselt enkel de design tokens.
  let motion: string | undefined
  if (settings.reduceMotion === true) motion = 'reduce'
  if (settings.reduceMotion === false) motion = 'full'

  return (
    <html
      lang="nl"
      data-theme={THEME_ATTRIBUTE[settings.theme]}
      data-density={settings.compact ? 'compact' : undefined}
      data-motion={motion}
    >
      <head>
        <meta charSet="utf-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <Meta />
        <Links />
      </head>
      <body>
        {children}
        <ScrollRestoration />
        <Scripts />
      </body>
    </html>
  )
}

export default function App() {
  return <Outlet />
}

export function ErrorBoundary({ error }: Route.ErrorBoundaryProps) {
  let message = 'Er ging iets mis'
  let details = 'Er trad een onverwachte fout op.'
  let stack: string | undefined

  if (isRouteErrorResponse(error)) {
    message = error.status === 404 ? 'Pagina niet gevonden' : 'Fout'
    details =
      error.status === 404
        ? 'Deze pagina bestaat niet.'
        : error.statusText || details
  } else if (import.meta.env.DEV && error instanceof Error) {
    details = error.message
    stack = error.stack
  }

  return (
    <main className="error-page">
      <title>{`${message} · Studieboard`}</title>
      <h1 className="text-heading-2xl">{message}</h1>
      <p>{details}</p>
      {stack && (
        <pre>
          <code>{stack}</code>
        </pre>
      )}
    </main>
  )
}

export function HydrateFallback() {
  return <p className="hydrate-fallback">Studieboard laden…</p>
}
