import Link from 'next/link'

export default function NotFound() {
  return (
    <div className="wrap subhero">
      <p className="eyebrow">Erreur 404</p>
      <h1>Page introuvable</h1>
      <p >Vous pouvez retrouver les fiches disponibles dans les réalisations.</p>
      <div className="action-row">
        <Link prefetch={false} className="text-link" href="/projets">Réalisations <span aria-hidden="true">→</span></Link>
        <Link prefetch={false} className="text-link" href="/">Retour à l’accueil <span aria-hidden="true">→</span></Link>
      </div>
    </div>
  )
}
