import Image from 'next/image'
import type { Artwork } from '@/data/projects'
import type { PortfolioImage } from '@/data/profile'
import VisualZoom from './VisualZoom'
import styles from './Visual.module.css'

export function ArtworkImage({ artwork }: { artwork: Artwork }) {
  return <Image className={styles.art} src={`/images/illustrations/${artwork}.svg`} alt="" width={640} height={350} unoptimized />
}

export default function Visual({ artwork, image, title, caption = 'Illustration originale' }: {
  artwork: Artwork
  image?: PortfolioImage
  title: string
  caption?: string
}) {
  const visual = image ?? { src: `/images/illustrations/${artwork}.svg` as const, width: 640, height: 350, alt: '' }

  return (
    <figure className={styles.visual} data-visual>
      <Image {...visual} alt={visual.alt} className={styles.art} sizes="(max-width: 720px) 90vw, 600px" />
      <VisualZoom image={visual} title={title} caption={caption} illustration={!image} />
      <figcaption className={styles.visualCaption} data-visual-caption>{caption}</figcaption>
    </figure>
  )
}
