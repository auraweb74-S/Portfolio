import Image from 'next/image'
import type { Artwork } from '@/data/projects'
import type { PortfolioImage } from '@/data/profile'
import VisualZoom from './VisualZoom'
import styles from './Visual.module.css'

export function ArtworkImage({ artwork }: { artwork: Artwork }) {
  return <Image className={styles.art} src={`/images/illustrations/${artwork}.svg`} alt="" width={640} height={350} unoptimized />
}

export default function Visual({
  artwork,
  image,
  title,
  caption = 'Illustration originale',
  credit,
  detail = false,
  zoomable = true,
  loading,
  sizes = '(max-width: 720px) 90vw, 600px',
}: {
  artwork: Artwork
  image?: PortfolioImage
  title: string
  caption?: string
  credit?: string
  detail?: boolean
  zoomable?: boolean
  loading?: 'eager' | 'lazy'
  sizes?: string
}) {
  const { src, width, height, alt } = image ?? { src: `/images/illustrations/${artwork}.svg`, width: 640, height: 350, alt: '' }

  return (
    <figure className={`${styles.visual}${image && detail ? ` ${styles.detail}` : ''}`} data-visual data-capture={image ? '' : undefined}>
      <Image src={src} width={width} height={height} alt={alt} className={styles.art} sizes={sizes} loading={loading} />
      {image && zoomable && <VisualZoom image={image} title={title} caption={caption} credit={credit} />}
      <figcaption className={styles.visualCaption} data-visual-caption>
        {caption}
        {credit && <small className={styles.visualCredit}>{credit}</small>}
      </figcaption>
    </figure>
  )
}
