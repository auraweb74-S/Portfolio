import { cvHref, getCvFile } from '@/lib/cv'

export default function CvDownload({ className }: { className: string }) {
  if (!getCvFile()) return null

  return (
    <a className={className} href={cvHref} download>
      Télécharger mon CV (PDF) <span aria-hidden="true">↓</span>
    </a>
  )
}
