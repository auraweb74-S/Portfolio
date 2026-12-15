import { statSync } from 'node:fs'
import { isAbsolute, join } from 'node:path'

export const cvHref = '/cv/Steve-Saunier-CV.pdf'

export function getCvFile() {
  // La V4 reste dans le dossier de mission et n’est lue que par le serveur de développement.
  const review = process.env.NODE_ENV === 'development'
    ? process.env.PORTFOLIO_LOCAL_CV_FILE
    : undefined
  const path = review && isAbsolute(review)
    ? review
    : join(process.cwd(), 'assets/cv/Steve-Saunier-CV.pdf')

  return statSync(path, { throwIfNoEntry: false })?.isFile()
    ? { path, localReview: path === review }
    : undefined
}
