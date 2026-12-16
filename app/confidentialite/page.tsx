import Link from 'next/link'
import { profile } from '@/data/profile'
import { pageMetadata } from '@/lib/seo'
import styles from './page.module.css'

export const metadata = pageMetadata(
  'Confidentialité',
  'Données traitées lors d’une prise de contact avec Steve Saunier, prestataires, durées de conservation et exercice de vos droits.',
  '/confidentialite',
)

export default function PrivacyPage() {
  return (
    <article className={`wrap section ${styles.notice}`}>
      <h1>Confidentialité</h1>
      <p>Cette notice concerne les prises de contact depuis le portfolio de Steve Saunier.</p>

      <section>
        <h2>Pourquoi ces données sont utilisées</h2>
        <p>Steve Saunier traite votre nom, votre adresse email, le sujet et votre message pour répondre à votre demande et assurer le suivi de l’échange. Ce traitement repose sur son intérêt légitime à gérer les messages qui lui sont adressés. Ces champs sont nécessaires à l’envoi via le formulaire. Vous pouvez aussi <a href={`mailto:${profile.email}`}>écrire directement par email</a>.</p>
      </section>

      <section>
        <h2>Qui reçoit les données</h2>
        <p>Web3Forms, exploité par Web3Creative, traite et transmet votre message à Steve Saunier dans sa messagerie Gmail. Le filtre antispam de Web3Forms peut transmettre votre adresse IP et votre adresse email à CleanTalk ou à Akismet. <a href="https://web3forms.com/privacy">Politique de Web3Forms</a> · <a href="https://policies.google.com/privacy?hl=fr">Politique de Google</a></p>
        <p>Quand vous autorisez hCaptcha, Intuition Machines traite des données techniques, comme l’adresse IP et les interactions avec le navigateur, pour vérifier que vous êtes une personne. Des traceurs peuvent servir à la sécurité, au fonctionnement du service et à l’accessibilité. Vous pouvez désactiver le module depuis le formulaire. <a href="https://www.hcaptcha.com/privacy">Politique de hCaptcha</a></p>
      </section>

      <section>
        <h2>Conservation</h2>
        <p>Le réglage du formulaire dans Web3Forms fixe la conservation des soumissions à sept jours.</p>
        <p>Dans Gmail, les messages d’un échange ordinaire sont conservés six mois après sa clôture, sauf si l’échange doit se poursuivre ou si une obligation légale impose une conservation plus longue.</p>
        <p>Pour les données techniques, hCaptcha indique une conservation qui dépend de la finalité et des besoins de prévention des abus.</p>
      </section>

      <section>
        <h2>Transferts internationaux</h2>
        <p>Les prestataires peuvent traiter des données hors de l’Espace économique européen, notamment aux États-Unis. Web3Creative, établi en Inde, décrit les clauses contractuelles types dans son accord de traitement. Intuition Machines indique adhérer au cadre de protection des données UE–États-Unis. Vous pouvez demander des informations sur les garanties applicables à Steve Saunier. <a href="https://web3forms.com/dpa">Accord de traitement de Web3Forms</a> · <a href="https://www.hcaptcha.com/privacy">Informations sur les transferts de hCaptcha</a></p>
      </section>

      <section>
        <h2>Vos droits</h2>
        <p>Selon les conditions prévues par le RGPD, vous pouvez demander l’accès à vos données, leur rectification, leur effacement ou la limitation de leur traitement, et vous y opposer. Écrivez à <a href={`mailto:${profile.email}`}>{profile.email}</a>. Vous pouvez également <a href="https://www.cnil.fr/fr/adresser-une-plainte">adresser une réclamation à la CNIL</a>.</p>
      </section>

      <Link className="text-link" href="/contact" prefetch={false}>Revenir au contact</Link>
    </article>
  )
}
