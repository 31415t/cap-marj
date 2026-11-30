import { describe, it, expect, vi } from 'vitest'
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { MemoryRouter } from 'react-router-dom'
import { TeamCard } from '../TeamCard'
import type { TeamMember } from '../../../data/contracts'

const base: TeamMember = {
  id: 'm1',
  fullName: 'Jean Renold Alphonse',
  displayTitle: 'Fondateur',
  shortBio: 'Psychologue et professeur.',
  fullBio: 'Biographie complète.',
  photoPath: null,
  position: 1,
  isPublished: true,
}

function renderCard(member: TeamMember = base) {
  return render(
    <MemoryRouter>
      <TeamCard member={member} />
    </MemoryRouter>,
  )
}

describe('TeamCard', () => {
  it('affiche nom, fonction, résumé', () => {
    renderCard()
    expect(screen.getByRole('heading', { name: 'Jean Renold Alphonse' })).toBeInTheDocument()
    expect(screen.getByText('Fondateur')).toBeInTheDocument()
    expect(screen.getByText('Psychologue et professeur.')).toBeInTheDocument()
  })

  it('affiche un placeholder initiale quand photoPath est null', () => {
    renderCard()
    expect(screen.getByText('JR', { selector: 'div' })).toBeInTheDocument()
    expect(screen.queryByRole('img')).not.toBeInTheDocument()
  })

  it('affiche une image quand photoPath est fourni', () => {
    renderCard({ ...base, photoPath: '/photo.jpg' })
    const img = screen.getByRole('img', { name: /portrait de jean renold alphonse/i })
    expect(img).toHaveAttribute('src', '/photo.jpg')
  })

  it('appelle onReadMore au clic sur le lien', async () => {
    const onReadMore = vi.fn()
    render(<TeamCard member={base} onReadMore={onReadMore} />)
    await userEvent.click(screen.getByRole('button', { name: /lire la présentation/i }))
    expect(onReadMore).toHaveBeenCalledOnce()
  })
})