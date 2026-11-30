import type { RouteRecord } from 'vite-react-ssg'
import { HomePage } from './features/home/HomePage'
import { DesignPage } from './features/dev/DesignPage'
import equipeSeed from './data/seed/equipe.json'
import { RootLayout } from './shared/ui/RootLayout'
import {
  LazyAboutPage,
  LazyContactPage,
  LazyLegalPage,
  LazyNotFoundPage,
  LazyPrivacyPage,
  LazyTeamMemberPage,
  LazyTeamPage,
} from './routes/lazyPages'

export const routes: RouteRecord[] = [
  {
    path: '/',
    Component: RootLayout,
    children: [
      { index: true, Component: HomePage },
      { path: 'equipe', Component: LazyTeamPage },
      {
  path: 'equipe/:slug',
  Component: LazyTeamMemberPage,
  getStaticPaths: () => equipeSeed.map((m) => `/equipe/${m.slug}`),
},
      { path: 'contact', Component: LazyContactPage },
      { path: 'a-propos', Component: LazyAboutPage },
{ path: 'mentions-legales', Component: LazyLegalPage },
{ path: 'confidentialite', Component: LazyPrivacyPage },
{ path: '*', Component: LazyNotFoundPage },
    ],
  },
  ...(import.meta.env.DEV
    ? [{ path: '/dev/design', Component: DesignPage }]
    : []),
]