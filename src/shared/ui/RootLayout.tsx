import { Outlet, ScrollRestoration } from 'react-router-dom'
import { PageLayout } from './PageLayout'

export function RootLayout() {
  return (
    <PageLayout>
      <ScrollRestoration />
      <Outlet />
    </PageLayout>
  )
}
