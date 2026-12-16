import type { ContactInput, ContactMessage } from './contact'
import { validateContact } from './contact'

type ContactDelivery = {
  /** Applique la protection antispam approuvée avant tout envoi. */
  allow: (request: Request, body: ContactInput) => Promise<boolean>
  send: (message: ContactMessage) => Promise<void>
}

// Point de raccordement serveur. Renseigner un transport et sa protection ensemble, après validation.
const getDelivery = (): ContactDelivery | undefined => undefined
const maxBodyBytes = 16_384

export function contactEnabled() { return Boolean(getDelivery()) }

async function readInput(request: Request): Promise<ContactInput | undefined> {
  const reader = request.body?.pipeThrough(new TextDecoderStream()).getReader()
  if (!reader) return
  const encoder = new TextEncoder()
  let raw = ''
  let bytes = 0

  try {
    for (;;) {
      const { done, value } = await reader.read()
      if (done) break
      bytes += encoder.encode(value).byteLength
      if (bytes > maxBodyBytes) {
        await reader.cancel()
        return
      }
      raw += value
    }
    const input: unknown = JSON.parse(raw)
    if (input && typeof input === 'object' && !Array.isArray(input)) return input as ContactInput
  } catch {
    // Une entrée invalide ne doit jamais être journalisée ou envoyée.
  } finally {
    reader.releaseLock()
  }
}

export async function receiveContact(request: Request) {
  const respond = (status: number, result: string) => Response.json({ result }, { status, headers: { 'Cache-Control': 'no-store' } })
  const delivery = getDelivery()
  if (!delivery) return respond(503, 'unavailable')
  if (request.headers.get('origin') !== new URL(request.url).origin) return respond(403, 'rejected')
  if (request.headers.get('content-type')?.split(';')[0] !== 'application/json') return respond(415, 'invalid')

  const input = await readInput(request)
  if (!input || input.website !== '') return respond(400, 'invalid')
  const { message, valid } = validateContact(input)
  if (!valid) return respond(400, 'invalid')

  try {
    if (!await delivery.allow(request, input)) return respond(429, 'retry')
    await delivery.send(message)
    return respond(200, 'sent')
  } catch {
    return respond(502, 'failed')
  }
}
