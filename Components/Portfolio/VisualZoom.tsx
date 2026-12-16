'use client'

import { useId, useRef, useState, type ReactNode } from 'react'
import Image from 'next/image'
import type { PortfolioImage } from '@/data/profile'
import Icon from './Icon'
import styles from './Visual.module.css'

type Preview = { image: PortfolioImage; caption: string; credit?: string; children?: never } | {
  image?: never
  caption?: never
  credit?: never
  children: ReactNode
}

export default function VisualZoom({ image, title, caption, credit, children }: Preview & { title: string }) {
  const id = useId()
  const dialog = useRef<HTMLDialogElement>(null)
  const trigger = useRef<HTMLButtonElement>(null)
  const close = useRef<HTMLButtonElement>(null)
  const [previewReady, setPreviewReady] = useState(false)

  function open() {
    setPreviewReady(true)
    dialog.current?.showModal()
    close.current?.focus()
  }

  return (
    <>
      <button ref={trigger} className={image ? `icon-button ${styles.zoom}` : `button ${styles.diagramZoom}`} type="button" aria-label={`Agrandir ${image ? 'le visuel' : 'le schéma'} · ${title}`} onClick={open}>
        {!image && 'Agrandir le schéma'} <Icon name="expand" />
      </button>
      <dialog ref={dialog} className={`${styles.previewDialog}${image ? ` ${styles.imageDialog}` : ''}`} aria-labelledby={id} onClose={() => {
        setPreviewReady(false)
        trigger.current?.focus()
      }} onClick={(event) => {
        if (event.target === event.currentTarget) dialog.current?.close()
      }}>
        <div className={styles.dialogBody}>
          <div className={styles.dialogHead}>
            <h2 id={id}>{title}</h2>
            <button type="button" ref={close} className={`icon-button ${styles.dialogClose}`} aria-label="Fermer le visuel" onClick={() => dialog.current?.close()}><Icon name="close" /></button>
          </div>
          <div className={styles.dialogContent}>
            {previewReady && (image ? (
              <Image src={image.src} width={image.width} height={image.height} alt={image.alt || caption} className={styles.art} sizes="(max-width: 1232px) calc(100vw - 4.5rem), 1152px" />
            ) : children)}
            {caption && caption !== title && <p className={styles.dialogCaption}>{caption}</p>}
            {credit && <p className={styles.dialogCaption}><small>{credit}</small></p>}
            {image && <a className="small-link" href={image.src}>Ouvrir l’image en taille réelle <Icon name="diagonal" /></a>}
          </div>
        </div>
      </dialog>
    </>
  )
}
