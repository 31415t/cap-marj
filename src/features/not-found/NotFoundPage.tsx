import { Link } from 'react-router-dom'
import { Button } from '../../shared/ui/Button'
import { SectionTitle } from '../../shared/ui/SectionTitle'
import { PageMeta } from '../../shared/ui/PageMeta'

export function NotFoundPage() {
  return (
    <div className="py-16 text-center space-y-6">
      <PageMeta
        title="Page introuvable — CAP-MARJ"
        description="La page demandée n'existe pas sur le site du CAP-MARJ."
        path="/404"
        noIndex
      />
      <SectionTitle level={1}>Page introuvable</SectionTitle>
      <p className="text-lead text-encre-douce">
        Cette page n'existe pas ou a été déplacée.
      </p>
      <div className="flex flex-wrap gap-4 justify-center">
        <Link to="/"><Button>Retour à l'accueil</Button></Link>
        <Link to="/#services"><Button variant="secondary">Voir les services</Button></Link>
      </div>
    </div>
  )
}