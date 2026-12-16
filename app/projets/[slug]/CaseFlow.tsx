'use client'

import { useId, useRef, useState, useSyncExternalStore, type KeyboardEvent } from 'react'
import VisualZoom from '@/Components/Portfolio/VisualZoom'
import type { CaseFlow as Flow } from '@/data/projects'
import styles from './page.module.css'

const subscribe = () => () => {}

function Diagram({ nodes, current }: { nodes: Flow['nodes']; current?: number }) {
  return (
    <ol className={styles.flowDiagram} role="list" aria-label="Étapes du parcours">
      {nodes.map(({ title, detail }, index) => (
        <li key={title} className={index === current ? styles.current : undefined} aria-current={index === current ? 'step' : undefined}>
          <span>{title}</span><small>{detail}</small>
        </li>
      ))}
    </ol>
  )
}

function FlowDiagram({ nodes, current, title }: { nodes: Flow['nodes']; current?: number; title: string }) {
  return (
    <>
      <Diagram nodes={nodes} current={current} />
      <VisualZoom title={title}><Diagram nodes={nodes} current={current} /></VisualZoom>
    </>
  )
}

export default function CaseFlow({ nodes, steps, title }: Pick<Flow, 'nodes' | 'steps' | 'title'>) {
  const enhanced = useSyncExternalStore(subscribe, () => true, () => false)
  const [selected, setSelected] = useState(0)
  const prefix = useId()
  const tabs = useRef<(HTMLButtonElement | null)[]>([])

  if (!steps?.length) {
    return <div className={`${styles.flowCard} ${styles.flowPanel}`}><FlowDiagram nodes={nodes} title={title} /></div>
  }

  function handleKeys(event: KeyboardEvent, position: number, count: number) {
    const byKey: Record<string, number> = {
      ArrowRight: (position + 1) % count,
      ArrowLeft: (position + count - 1) % count,
      Home: 0,
      End: count - 1,
    }
    const next = byKey[event.key]
    if (typeof next !== 'number') return
    event.preventDefault()
    setSelected(next)
    tabs.current[next]?.focus()
  }

  return (
    <div className={styles.flowCard}>
      {enhanced && (
        <div className={styles.flowTabs} role="tablist" aria-label="Parcours de demande">
          {steps.map(({ label }, index) => (
            <button type="button" ref={(node) => { tabs.current[index] = node }} key={label} role="tab"
              id={`${prefix}-tab-${index}`} aria-controls={`${prefix}-step-${index}`}
              aria-selected={index === selected} tabIndex={index === selected ? 0 : -1}
              onClick={() => setSelected(index)} onKeyDown={(event) => handleKeys(event, index, steps.length)}>
              {label}
            </button>
          ))}
        </div>
      )}
      {steps.map(({ label, title, text, reference }, index) => (
        <section key={label} className={styles.flowPanel} id={`${prefix}-step-${index}`}
          hidden={enhanced && index !== selected} tabIndex={enhanced ? 0 : undefined}
          role={enhanced ? 'tabpanel' : undefined} aria-labelledby={enhanced ? `${prefix}-tab-${index}` : undefined}>
          <div className={styles.flowCopy}>
            <h3>{title}</h3><p>{text}</p>{reference && <p className={styles.flowSource}>{reference}</p>}
          </div>
          {enhanced && <FlowDiagram nodes={nodes} current={index} title={title} />}
        </section>
      ))}
      {!enhanced && <div className={styles.flowPanel}><Diagram nodes={nodes} /></div>}
    </div>
  )
}
