import { lazy, Suspense } from 'react'

const TeamPage = lazy(() => import('../features/team/TeamPage').then((module) => ({ default: module.TeamPage })))
const TeamMemberPage = lazy(() => import('../features/team/TeamMemberPage').then((module) => ({ default: module.TeamMemberPage })))
const AboutPage = lazy(() => import('../features/about/AboutPage').then((module) => ({ default: module.AboutPage })))
const LegalPage = lazy(() => import('../features/legal/LegalPage').then((module) => ({ default: module.LegalPage })))
const PrivacyPage = lazy(() => import('../features/legal/PrivacyPage').then((module) => ({ default: module.PrivacyPage })))
const NotFoundPage = lazy(() => import('../features/not-found/NotFoundPage').then((module) => ({ default: module.NotFoundPage })))
const ContactPage = lazy(() => import('../features/contact/ContactPage').then((module) => ({ default: module.ContactPage })))

export function LazyTeamPage() {
  return <Suspense fallback={null}><TeamPage /></Suspense>
}

export function LazyTeamMemberPage() {
  return <Suspense fallback={null}><TeamMemberPage /></Suspense>
}

export function LazyAboutPage() {
  return <Suspense fallback={null}><AboutPage /></Suspense>
}

export function LazyLegalPage() {
  return <Suspense fallback={null}><LegalPage /></Suspense>
}

export function LazyPrivacyPage() {
  return <Suspense fallback={null}><PrivacyPage /></Suspense>
}

export function LazyNotFoundPage() {
  return <Suspense fallback={null}><NotFoundPage /></Suspense>
}

export function LazyContactPage() {
  return <Suspense fallback={null}><ContactPage /></Suspense>
}
