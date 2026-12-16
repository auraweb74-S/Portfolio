export const categories = { client: 'Client', formation: 'Formation', collectif: 'Collectif' } as const
export const statuses = { livre: 'Livré', realise: 'Réalisé', archive: 'Archive', 'en-cours': 'En cours' } as const
export type Category = keyof typeof categories
export type Status = keyof typeof statuses
