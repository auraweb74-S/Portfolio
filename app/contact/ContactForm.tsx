'use client'

import HCaptcha from '@hcaptcha/react-hcaptcha'
import Link from 'next/link'
import { useRef, useState, useSyncExternalStore, type FormEvent } from 'react'
import Icon from '@/Components/Portfolio/Icon'
import { contactLimits, contactTopics, validateContact, type ContactErrors } from '@/lib/contact'
import { isDarkTheme, subscribeToTheme } from '@/lib/theme'
import styles from './page.module.css'

type State = 'idle' | 'invalid' | 'captcha' | 'sending' | 'sent' | 'retry' | 'rejected' | 'unavailable' | 'unconfirmed'
type CaptchaState = 'off' | 'loading' | 'ready' | 'verified' | 'expired' | 'error' | 'unavailable'

const accessKey = process.env.NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY?.trim()
const captchaSiteKey = '50b2fe65-b00b-4b9e-ad62-3ba471098be2'
const subscribe = () => () => {}

const messages: Record<State, string> = {
  idle: '',
  invalid: 'Corrigez les champs signalés.',
  captcha: 'Terminez la vérification antispam avant d’envoyer votre message.',
  sending: 'Envoi en cours…',
  sent: 'Votre message a bien été envoyé.',
  retry: 'Trop de tentatives d’envoi. Patientez avant de réessayer ou écrivez-moi par email.',
  rejected: 'Votre message n’a pas été accepté. Refaites la vérification antispam ou écrivez-moi par email.',
  unavailable: 'L’envoi est temporairement indisponible. Réessayez plus tard ou écrivez-moi par email.',
  unconfirmed: 'L’envoi n’a pas pu être confirmé. Vérifiez votre connexion ou écrivez-moi par email.',
}

const captchaMessages: Record<CaptchaState, string> = {
  off: '',
  loading: 'Chargement de la vérification…',
  ready: 'Cochez la case hCaptcha pour commencer la vérification.',
  verified: 'Vérification terminée.',
  expired: 'La vérification a expiré. Recommencez avant d’envoyer votre message.',
  error: 'La vérification a échoué. Réessayez ou utilisez le lien email.',
  unavailable: 'La vérification ne se charge pas. Réessayez ou utilisez le lien email.',
}

export default function ContactForm({ email }: { email: string }) {
  const hydrated = useSyncExternalStore(subscribe, () => true, () => false)
  const dark = useSyncExternalStore(subscribeToTheme, isDarkTheme, () => false)
  const [errors, setErrors] = useState<ContactErrors>({})
  const [state, setState] = useState<State>('idle')
  const [captchaState, setCaptchaState] = useState<CaptchaState>('off')
  const inFlight = useRef(false)
  const captcha = useRef<HCaptcha>(null)
  const token = useRef('')
  const captchaSection = useRef<HTMLElement>(null)
  const sending = state === 'sending'
  const captchaMounted = captchaState !== 'off' && captchaState !== 'unavailable'
  const showEmailFallback = state === 'retry' || state === 'rejected' || state === 'unavailable' || state === 'unconfirmed'

  function updateCaptcha(next: CaptchaState) {
    token.current = ''
    setCaptchaState(next)
  }

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (inFlight.current || !accessKey) return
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
    const captchaToken = token.current
    if (!captchaToken || !captcha.current?.isReady() || captcha.current.getResponse() !== captchaToken) {
      setState('captcha')
      captchaSection.current?.focus()
      return
    }

    inFlight.current = true
    token.current = ''
    setState('sending')
    try {
      const response = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({ ...message, access_key: accessKey, 'h-captcha-response': captchaToken }),
        credentials: 'omit',
        redirect: 'error',
        signal: AbortSignal.timeout(12_000),
      })
      if (response.ok) {
        const data: { success?: unknown } | null = await response.json()
        if (data?.success === true) {
          form.reset()
          setState('sent')
        } else {
          setState('rejected')
        }
      } else {
        setState(response.status === 429 ? 'retry' : response.status >= 500 ? 'unavailable' : 'rejected')
      }
    } catch {
      setState('unconfirmed')
    } finally {
      inFlight.current = false
      token.current = ''
      captcha.current?.resetCaptcha()
      setCaptchaState((current) => current === 'verified' ? 'ready' : current)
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
    <form className={styles.contactForm} method="post" aria-labelledby="contact-title" aria-describedby="contact-description" noValidate={hydrated} onSubmit={submit}>
      <h2 id="contact-title">Écrire un message</h2>
      <p id="contact-description">{accessKey ? 'Tous les champs sont requis.' : <>Le formulaire est indisponible. Vous pouvez <a href={`mailto:${email}`}>m’écrire directement par email</a>.</>}</p>
      <div className={styles.contactFormGrid}>
        <label>Votre nom<input {...field('name')} type="text" autoComplete="name" maxLength={contactLimits.name} readOnly={!accessKey || sending} />{error('name')}</label>
        <label>Votre adresse email<input {...field('email')} type="email" autoComplete="email" maxLength={contactLimits.email} readOnly={!accessKey || sending} />{error('email')}</label>
      </div>
      <label>Sujet<select {...field('subject')} defaultValue="" disabled={!accessKey || sending}><option value="">Choisir un sujet</option>{contactTopics.map((topic) => <option key={topic}>{topic}</option>)}</select>{error('subject')}</label>
      <label>Votre message<textarea {...field('message')} rows={5} maxLength={contactLimits.message} readOnly={!accessKey || sending} />{error('message')}</label>
      <p className={styles.privacySummary}>
        Vos données servent à répondre à votre demande. Web3Forms transmet le message à ma messagerie Gmail.
        Web3Forms et hCaptcha peuvent traiter des données hors de l’Espace économique européen. <Link href="/confidentialite" prefetch={false}>Confidentialité et durées de conservation</Link>.
      </p>
      {accessKey && (
        <section className={styles.captcha} aria-labelledby="captcha-title" aria-describedby="captcha-description" tabIndex={-1} ref={captchaSection}>
          <h3 id="captcha-title">Vérification antispam</h3>
          <p id="captcha-description">hCaptcha utilise des données techniques et peut déposer des traceurs pour la vérification et l’accessibilité. Il se charge si vous l’autorisez. Vous pouvez aussi <a href={`mailto:${email}`}>m’écrire par email</a>.</p>
          <button type="button" className="button" disabled={!hydrated || sending} onClick={() => updateCaptcha(captchaMounted ? 'off' : 'loading')}>
            {captchaMounted ? 'Désactiver hCaptcha' : captchaState === 'unavailable' ? 'Réessayer de charger hCaptcha' : 'Autoriser hCaptcha'}
          </button>
          {captchaMounted && (
            <HCaptcha
              ref={captcha}
              sitekey={captchaSiteKey}
              reCaptchaCompat={false}
              languageOverride="fr"
              size="compact"
              theme={dark ? 'dark' : 'light'}
              sentry={false}
              userJourneys={false}
              onReady={() => updateCaptcha('ready')}
              onVerify={(value) => {
                if (!value) return
                token.current = value
                setCaptchaState('verified')
                setState((current) => current === 'captcha' ? 'idle' : current)
              }}
              onExpire={() => updateCaptcha('expired')}
              onChalExpired={() => {
                captcha.current?.resetCaptcha()
                updateCaptcha('expired')
              }}
              onError={(error) => updateCaptcha(error.startsWith('script-') ? 'unavailable' : 'error')}
            />
          )}
          <p className={styles.captchaStatus} role="status">{captchaMessages[captchaState]}</p>
        </section>
      )}
      <button type="submit" className="button primary" disabled={!hydrated || !accessKey} aria-disabled={sending || undefined}>
        {sending ? 'Envoi en cours…' : 'Envoyer mon message'} <Icon name="arrow" />
      </button>
      <div className={styles.formFeedback} role="status">
        {messages[state]}
        {showEmailFallback && <> <a href={`mailto:${email}`}>Ouvrir ma messagerie</a></>}
      </div>
    </form>
  )
}
