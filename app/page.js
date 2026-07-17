import Image from "next/image";
import styles from "./page.module.css";
import Tag from "../Components/Tag/Tag.jsx"
import Navigation from "@/Components/Navigation/Navigation";

let technologies = [
  "PHP",
  "Javascript",
  "React + Vite",
  "Next.Js",
  "Node.Js",
  "Symfony",
  "Figma",
  "TypeScript",
  "Tailwind, Bottstrap, Bulma",
  "GraphQL / MariaDB",
  "SQL / DQL",
  "Astro / Wordpress (Elementor)"
];

export default function Home() {
  return (
    <div className={styles.hero}>
      <div className={styles.heroContent}>
        <h1 className={styles.heroTitle}>
          Bonjour, je suis <span className={styles.highlight}>Steve SAUNIER</span>
        </h1>
        <p className={styles.heroSubtitle}>
          Développeur Web Full-Stack
        </p>
        <p className={styles.heroDescription}>
          Je crée des applications web modernes, performantes et accessibles
          avec React, Next.js et Node.js.
        </p>
        <div className={styles.heroButtons}>
          <a href="projets" className={`${styles.btn} ${styles.btnPrimary}`}>
            Voir mes projets
          </a>
          <a href="contact" className={`${styles.btn} ${styles.btnSecondary}`}>
            Me contacter
          </a>
        </div>
          <div className={styles.tagContainer}>
            {technologies.map((tech,index) => (<Tag key={index}>{tech}</Tag> )
              )}
          </div>
      </div>
    </div>
  )
}