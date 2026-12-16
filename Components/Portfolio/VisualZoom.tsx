'use client'

import { useId, useRef, useState } from 'react'
import Image from 'next/image'
import type { PortfolioImage } from '@/data/profile'
import Icon from './Icon'
import styles from './Visual.module.css'

export default function VisualZoom({ image, title, caption, illustration }: {
  image: PortfolioImage
  title: string
  caption: string
  illustration: boolean
}) {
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
      <button ref={trigger} className={`icon-button ${styles.zoom}`} type="button" aria-label={`Agrandir ${illustration ? 'l’illustration' : 'le visuel'} · ${title}`} onClick={open}>
        <Icon name="expand" />
      </button>
      <dialog ref={dialog} className={styles.previewDialog} aria-labelledby={id} onClose={() => {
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
            {previewReady && <Image {...image} alt={image.alt || caption} className={styles.art} sizes="(max-width: 850px) 90vw, 760px" />}
            <p className={styles.dialogCaption}>{caption}</p>
          </div>
        </div>
      </dialog>
    </>
  )
}
