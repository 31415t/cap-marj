// src/features/team/TeamMemberPage.tsx
import { useEffect, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { getContentRepository } from '../../data'
import type { TeamMember } from '../../data/contracts'
import ArrowLeft from 'lucide-react/dist/esm/icons/arrow-left.mjs'
import { SectionTitle } from '../../shared/ui/SectionTitle'
import { PageMeta } from '../../shared/ui/PageMeta'
import equipeSeed from '../../data/seed/equipe.json'

export function TeamMemberPage() {
  const { slug } = useParams<{ slug: string }>()
  const initialMember = equipeSeed.find((candidate) => candidate.slug === slug) as TeamMember | undefined
  const [member, setMember] = useState<TeamMember | null>(initialMember ?? null)
  const [notFound, setNotFound] = useState(Boolean(slug && !initialMember))

  useEffect(() => {
    if (!slug) return
    getContentRepository()
      .listTeam()
      .then((team) => {
        const found = team.find((m) => m.slug === slug)
        if (found) setMember(found)
        else setNotFound(true)
      })
  }, [slug])

  if (notFound) {
    return (
      <div className="py-12 text-center space-y-4">
        <SectionTitle level={1} className="text-h2 text-encre justify-center">Membre introuvable</SectionTitle>
        <Link
  to="/equipe"
  className="inline-flex items-center gap-2 text-petit text-vert-cap hover:text-vert-cap-fonce"
>
  <ArrowLeft className="w-4 h-4" strokeWidth={1.5} aria-hidden="true" />
  Toute l'équipe
</Link>
      </div>
    )
  }

  if (!member) return <p className="py-12 text-encre-douce">Chargement…</p>

  return (
    <article className="py-8 grid grid-cols-1 md:grid-cols-12 gap-8">
      <PageMeta
        title={`${member.fullName} — CAP-MARJ`}
        description={`${member.fullName}, ${member.displayTitle}. Présentation professionnelle au sein du CAP-MARJ.`}
        path={`/equipe/${member.slug}`}
        image={member.photoPath || '/images/equipe/capmarjlogo.webp'}
        jsonLd={{
          '@context': 'https://schema.org',
          '@type': 'Person',
          name: member.fullName,
          jobTitle: member.displayTitle,
          ...(member.photoPath ? { image: member.photoPath } : {}),
          worksFor: {
            '@type': 'Organization',
            name: 'CAP-MARJ',
          },
        }}
      />
      <div className="md:col-span-4">
        <div className="aspect-[4/5] w-full bg-seve rounded-[var(--rayon-fiche)] overflow-hidden">
          {member.photoPath ? (
            <img src={member.photoPath} alt={`Portrait de ${member.fullName}`} className="w-full h-full object-cover" />
          ) : (
            <div className="w-full h-full flex items-center justify-center text-h2 font-titre text-marine" aria-hidden="true">
              {member.fullName.split(' ').slice(0, 2).map((w) => w[0]).join('')}
            </div>
          )}
        </div>
      </div>
      <div className="md:col-span-8 space-y-4">
        <Link to="/equipe" className="text-petit text-vert-cap underline underline-offset-[3px]">← Toute l'équipe</Link>
        <SectionTitle level={1}>{member.fullName}</SectionTitle>
        <p className="text-lead text-encre-douce">{member.displayTitle}</p>
        {member.fullBio && <p className="text-corps text-encre-douce max-w-[var(--mesure)]">{member.fullBio}</p>}
      </div>
    </article>
  )
}