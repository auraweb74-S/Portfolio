import type { ProjectArtwork } from '@/data/projects'
import styles from './ProjectCard.module.css'

const lineDrawings = {
  collective: (
    <>
      <path d="M92 101 151 68l51 24 65-42M151 68v48m51-24v34" />
      <path d="M92 101h175M151 68l51-36 65 18" opacity=".35" />
      <path d="m92 88 11 7v12l-11 7-11-7V95zm59-33 11 7v12l-11 7-11-7V62zm51 24 11 7v12l-11 7-11-7V86zm65-42 11 7v12l-11 7-11-7V44z" fill="var(--art-paper)" />
    </>
  ),
  'in-progress': (
    <>
      <path d="M70 111h54V81h53V51h53" />
      <path d="M230 51h58V25m-58 26v60h58" strokeDasharray="4 7" opacity=".65" />
      <circle cx="70" cy="111" r="13" fill="var(--art-paper)" />
      <circle cx="177" cy="81" r="13" fill="var(--art-paper)" />
      <circle cx="230" cy="51" r="19" fill="var(--art-paper)" />
      <circle cx="230" cy="51" r="5" fill="currentColor" />
    </>
  ),
  linux: (
    <>
      <path d="M66 107h36l24-27h28m50 0h41l27-29h29M80 66h24l21-24h52v15m0 47v18h63l19-20h35M152 80h52" />
      <rect x="151" y="58" width="54" height="46" rx="3" fill="var(--art-paper)" />
      <path d="M162 68h32v26h-32zM175 58V46m14 12V46m-14 58v12m14-12v12" />
      <circle cx="66" cy="107" r="5" fill="currentColor" />
      <circle cx="301" cy="51" r="5" />
      <circle cx="80" cy="66" r="5" />
      <circle cx="294" cy="102" r="5" />
    </>
  ),
  network: (
    <>
      <path d="m82 52 98 29 91-46m-91 46-73 47m73-47 95 39m-95-39 37-54M82 52l25 76m164-93 4 85" />
      <circle cx="180" cy="81" r="26" fill="var(--art-paper)" />
      <circle cx="180" cy="81" r="11" fill="currentColor" />
      <circle cx="82" cy="52" r="10" fill="var(--art-paper)" />
      <circle cx="107" cy="128" r="8" fill="var(--art-paper)" />
      <circle cx="271" cy="35" r="12" fill="var(--art-paper)" />
      <circle cx="275" cy="120" r="11" fill="var(--art-paper)" />
      <circle cx="217" cy="27" r="6" fill="var(--art-paper)" />
    </>
  ),
  recovery: (
    <>
      <path d="M54 77h252M180 24v111" opacity=".32" />
      <circle cx="180" cy="78" r="57" />
      <circle cx="180" cy="78" r="44" strokeDasharray="2 7" opacity=".6" />
      <rect x="111" y="57" width="140" height="42" rx="5" fill="var(--art-paper)" />
      <path d="M111 67H91v22h20m10-26v30m18-22h53m-53 14h33" />
      <circle cx="229" cy="78" r="7" />
    </>
  ),
  dashboard: (
    <>
      <path d="M87 35h186v90H87zM143 35v90m58-90v90M87 65h186M87 95h186" opacity=".45" />
      <rect x="90" y="37" width="51" height="56" fill="currentColor" opacity=".26" />
      <rect x="145" y="67" width="54" height="56" fill="currentColor" opacity=".25" />
      <rect x="204" y="37" width="67" height="26" fill="currentColor" opacity=".33" />
      <path d="M104 108h22m32-55h23m38 24h34m-34 34h34" />
      <circle cx="115" cy="65" r="10" />
    </>
  ),
  automation: (
    <>
      <path d="M58 78h57l34-34h60l36 34h58M115 78l34 35h60l36-35M149 44l60 69m0-69-60 69" />
      <path d="M179 22v114" strokeDasharray="2 7" opacity=".6" />
      <circle cx="58" cy="78" r="7" fill="currentColor" />
      <circle cx="115" cy="78" r="10" fill="var(--art-paper)" />
      <circle cx="245" cy="78" r="10" fill="var(--art-paper)" />
      <circle cx="303" cy="78" r="7" fill="currentColor" />
      <path d="m179 66 13 12-13 12-13-12z" fill="var(--art-paper)" />
    </>
  ),
}

function isLineDrawing(artwork: ProjectArtwork): artwork is keyof typeof lineDrawings {
  return Object.hasOwn(lineDrawings, artwork)
}

export default function ProjectIllustration({ artwork }: { artwork: ProjectArtwork }) {
  return (
    <div className={`${styles.cover} ${styles[artwork]}`} aria-hidden="true">
      {isLineDrawing(artwork) ? (
        <svg viewBox="0 0 360 160" preserveAspectRatio="xMidYMid slice" focusable="false">
          <g fill="none" stroke="currentColor" strokeWidth="1.25" strokeLinejoin="round">
            {lineDrawings[artwork]}
          </g>
        </svg>
      ) : <div className={styles.shape} />}
    </div>
  )
}
