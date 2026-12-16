export const contactTopics = ['Stage', 'Échange technique', 'Autre demande'] as const
export const contactLimits = { name: 90, email: 254, message: 2500 } as const
export type ContactField = 'name' | 'email' | 'subject' | 'message'
export type ContactErrors = Partial<Record<ContactField, string>>
export type ContactMessage = Record<ContactField, string>
export type ContactInput = Record<string, unknown>

export function validateContact(input: ContactInput) {
  function text(field: ContactField) {
    return typeof input[field] === 'string' ? input[field].trim() : ''
  }

  const message: ContactMessage = { name: text('name'), email: text('email'), subject: text('subject'), message: text('message') }
  const errors: ContactErrors = {}
  if (!message.name || message.name.length > contactLimits.name) errors.name = 'Indiquez votre nom, sur 90 caractères au maximum.'
  if (message.email.length > contactLimits.email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(message.email)) errors.email = 'Indiquez une adresse email valide.'
  if (!contactTopics.some((topic) => topic === message.subject)) errors.subject = 'Choisissez un sujet dans la liste.'
  if (!message.message || message.message.length > contactLimits.message) errors.message = 'Écrivez un message de 2 500 caractères au maximum.'
  return { message, errors, valid: Object.keys(errors).length === 0 }
}
