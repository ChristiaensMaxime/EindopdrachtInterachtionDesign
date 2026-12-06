import {
  BookOpen,
  Calendar,
  ChartColumn,
  ClipboardCheck,
  LayoutDashboard,
  Megaphone,
  Settings,
  User,
  type LucideIcon,
} from 'lucide-react'

export type NavEntry = {
  to: string
  label: string
  /** Korter label voor de BottomBar op mobiel */
  shortLabel?: string
  icon: LucideIcon
  /** Welke teller (badge) dit item toont */
  count?: 'deadlines' | 'unread'
  /** end: alleen actief op exact deze URL (anders is "/" altijd actief) */
  end?: boolean
  /** Optionele icoon-animatie uit icon-motion.css, bv. 'icon-turn' */
  iconClass?: string
}

export const mainNav: NavEntry[] = [
  { to: '/', label: 'Overzicht', icon: LayoutDashboard, end: true },
  { to: '/lesrooster', label: 'Lesrooster', shortLabel: 'Rooster', icon: Calendar },
  { to: '/vakken', label: 'Vakken', icon: BookOpen },
  { to: '/deadlines', label: 'Deadlines', icon: ClipboardCheck, count: 'deadlines' },
  { to: '/resultaten', label: 'Resultaten', icon: ChartColumn },
  { to: '/mededelingen', label: 'Mededelingen', icon: Megaphone, count: 'unread' },
]

export const secondaryNav: NavEntry[] = [
  { to: '/account', label: 'Account', icon: User },
  { to: '/instellingen', label: 'Instellingen', icon: Settings, iconClass: 'icon-turn' },
]

/** Op mobiel zitten deze pagina's onder "Meer". */
export const moreNav: (NavEntry & { description: string })[] = [
  { ...mainNav[2], description: '' },
  { ...mainNav[5], description: '' },
  { ...secondaryNav[0], description: 'Profiel en traject' },
  { ...secondaryNav[1], description: 'Thema, meldingen, taal' },
]

export const bottomNav = [mainNav[0], mainNav[1], mainNav[3], mainNav[4]]
