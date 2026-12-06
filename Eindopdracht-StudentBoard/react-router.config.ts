import type { Config } from '@react-router/dev/config'

export default {
  // SPA-modus: mock data uit JSON, geen server of loaders nodig (les Routing).
  // Thema en instellingen komen uit localStorage, dat bestaat enkel in de browser.
  ssr: false,
} satisfies Config
