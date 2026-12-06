import {
  type RouteConfig,
  index,
  layout,
  route,
} from '@react-router/dev/routes'

// Route config (les Routing): de layout is geen deel van de URL.
export default [
  layout('layouts/AppLayout.tsx', [
    index('routes/overzicht.tsx'),
    route('lesrooster', 'routes/lesrooster.tsx'),
    route('vakken', 'routes/vakken.tsx'),
    route('vakken/:courseId', 'routes/vak-detail.tsx'),
    route('deadlines', 'routes/deadlines.tsx'),
    route('resultaten', 'routes/resultaten.tsx'),
    route('mededelingen', 'routes/mededelingen.tsx', [
      index('routes/mededelingen-index.tsx'),
      route(':announcementId', 'routes/mededeling-detail.tsx'),
    ]),
    route('account', 'routes/account.tsx'),
    route('instellingen', 'routes/instellingen.tsx'),
    route('meer', 'routes/meer.tsx'),
    route('*', 'routes/not-found.tsx'),
  ]),
] satisfies RouteConfig
