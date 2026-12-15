import Link from 'next/link'

export default function NotFound() {
  return (
    <div className="container page-intro">
      <p className="eyebrow">Erreur 404</p>
      <h1>Page introuvable</h1>
      <p className="page-lead">Vous pouvez retrouver les fiches disponibles dans les réalisations.</p>
      <div className="actions">
        <Link className="text-link" href="/projets">Réalisations <span aria-hidden="true">→</span></Link>
        <Link className="text-link" href="/">Retour à l’accueil <span aria-hidden="true">→</span></Link>
      </div>
    </div>
  )
}
