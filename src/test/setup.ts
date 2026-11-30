import '@testing-library/jest-dom/vitest'
import type { ReactNode } from 'react'
import { vi } from 'vitest'

vi.mock('vite-react-ssg', async (importOriginal) => {
  const actual = await importOriginal<typeof import('vite-react-ssg')>()
  return {
    ...actual,
    Head: ({ children }: { children: ReactNode }) => children,
  }
})