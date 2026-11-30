import { render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import { SectionTitle } from '../SectionTitle'

describe('SectionTitle', () => {
  it('rend une icône décorative dans un titre de niveau 1', () => {
    const { container } = render(<SectionTitle level={1}>À propos</SectionTitle>)

    expect(screen.getByRole('heading', { level: 1, name: 'À propos' })).toBeInTheDocument()
    expect(container.querySelector('svg')).toHaveAttribute('aria-hidden', 'true')
  })

  it('rend un titre de niveau 2 avec les classes spécifiques', () => {
    render(<SectionTitle level={2} className="text-marine mb-6">Nos services</SectionTitle>)

    const heading = screen.getByRole('heading', { level: 2, name: 'Nos services' })
    expect(heading).toHaveClass('text-marine')
    expect(heading).toHaveClass('mb-6')
  })
})
