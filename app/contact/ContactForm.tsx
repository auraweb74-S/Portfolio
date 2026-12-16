'use client'

import { useRef, useState, useSyncExternalStore, type FormEvent } from 'react'
import Icon from '@/Components/Portfolio/Icon'
import { contactLimits, contactTopics, validateContact, type ContactErrors } from '@/lib/contact'
import styles from './page.module.css'

type State = 'idle' | 'invalid' | 'unavailable' | 'sending' | 'sent' | 'retry' | 'failed'
const subscribe = () => () => {}

const messages: Record<State, string> = {
  idle: '',
  invalid: 'Corrigez les champs signalés.',
  unavailable: 'Votre saisie est valide. L’envoi depuis le site reste indisponible. Utilisez le lien email pour me transmettre votre message.',
  sending: 'Envoi en cours…',
  sent: 'Votre message a bien été envoyé.',
  retry: 'Votre message n’a pas été envoyé. Patientez avant de réessayer ou contactez-moi directement par email.',
  failed: 'Votre message n’a pas été envoyé. Réessayez ou utilisez le lien email.',
}

export default function ContactForm({ email, enabled }: { email: string; enabled: boolean }) {
  const hydrated = useSyncExternalStore(subscribe, () => true, () => false)
  const [errors, setErrors] = useState<ContactErrors>({})
  const [state, setState] = useState<State>('idle')
  const inFlight = useRef(false)

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (inFlight.current) return
    const form = event.currentTarget
    const values = Object.fromEntries(new FormData(form))
    const { message, errors, valid } = validateContact(values)
    setErrors(errors)

    if (!valid) {
      setState('invalid')
      const firstField = form.elements.namedItem(Object.keys(errors)[0])
      if (firstField instanceof HTMLElement) requestAnimationFrame(() => firstField.focus())
      return
    }
    if (!enabled) {
      setState('unavailable')
      return
    }

    inFlight.current = true
    setState('sending')
    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...message, website: values.website }),
        signal: AbortSignal.timeout(12_000),
      })
      const data: { result?: string } = await response.json()
      if (response.ok && data.result === 'sent') {
        form.reset()
        setState('sent')
      } else {
        setState(response.status === 503 ? 'unavailable' : response.status === 429 ? 'retry' : 'failed')
      }
    } catch {
      setState('failed')
    } finally {
      inFlight.current = false
    }
  }

  const field = (name: keyof ContactErrors) => ({
    name, required: true,
    'aria-invalid': errors[name] ? true : undefined,
    'aria-describedby': errors[name] ? `contact-${name}-error` : undefined,
  })

  function error(name: keyof ContactErrors) {
    return errors[name] && <span className={styles.fieldError} id={`contact-${name}-error`}>{errors[name]}</span>
  }

  return (
    <form className={styles.contactForm} method="post" action="/api/contact" aria-labelledby="contact-title" aria-describedby="contact-description" noValidate={hydrated} onSubmit={submit}>
      <h2 id="contact-title">Écrire un message</h2>
      <p id="contact-description">{enabled ? 'Les champs sont requis. Vos informations servent à répondre à votre demande.' : 'L’envoi depuis le site reste à configurer. Vous pouvez vérifier les champs ou me contacter directement par email.'}</p>
      <div className={styles.contactFormGrid}>
        <label>Votre nom<input {...field('name')} type="text" autoComplete="name" maxLength={contactLimits.name} />{error('name')}</label>
        <label>Votre adresse email<input {...field('email')} type="email" autoComplete="email" maxLength={contactLimits.email} />{error('email')}</label>
      </div>
      <label>Sujet<select {...field('subject')} defaultValue=""><option value="">Choisir un sujet</option>{contactTopics.map((topic) => <option key={topic}>{topic}</option>)}</select>{error('subject')}</label>
      <label>Votre message<textarea {...field('message')} rows={5} maxLength={contactLimits.message} />{error('message')}</label>
      <div hidden><label>Site web<input name="website" tabIndex={-1} autoComplete="off" /></label></div>
      <button type="submit" className="button primary" disabled={!hydrated || state === 'sending'}>
        {enabled ? state === 'sending' ? 'Envoi en cours…' : 'Envoyer mon message' : 'Vérifier mon message'} <Icon name="arrow" />
      </button>
      <div className={styles.formFeedback} role="status">
        {messages[state]}
        {state === 'unavailable' && <a href={`mailto:${email}`}> Ouvrir ma messagerie</a>}
      </div>
    </form>
  )
}
