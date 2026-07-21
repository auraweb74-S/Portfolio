'use client'

import { useEffect, useRef, useState } from 'react';
import { usePathname } from 'next/navigation'
import Link from 'next/link'
import styles from './Navigation.module.css'

export default function Navigation() {
    const [isOpen, setIsOpen] = useState(false)
    const pathname = usePathname()

    const toggleMenu = () => {
      setIsOpen(!isOpen)
    }

    const closeMenu = () => {
      setIsOpen(false)
    }
// Accessibility, focus on burger button after Escape Touch when navigate with keyboard
    const menuButtonRef = useRef(null);

    useEffect(() => {
    if (!isOpen) {
      return;
    }

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        setIsOpen(false);
        menuButtonRef.current?.focus();
      }
    };

    document.addEventListener('keydown', handleKeyDown);

    return () => {
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen]);

 return (
   <nav className={styles.nav}>
     <div className={styles.container}>
       <Link href="/" className={styles.logo} onClick={closeMenu}>
         Mon Portfolio
       </Link>

        {/* Bouton burger pour mobile */}
        <button 
          className={styles.burger}
          ref={menuButtonRef}
          onClick={toggleMenu}
          aria-expanded={isOpen}
          aria-controls="navigation-menu"
          aria-label="Menu"
        >
          <span className={isOpen ? styles.burgerOpen : ''}></span>
          <span className={isOpen ? styles.burgerOpen : ''}></span>
          <span className={isOpen ? styles.burgerOpen : ''}></span>
        </button>

       <ul className={`${styles.menu} ${isOpen ? styles.menuOpen : ''}`}>
         <li>
           <Link href="/" className={pathname === '/' ? `${styles.link} ${styles.active}` : styles.link}>
             Accueil
           </Link>
         </li>
         <li>
           <Link href="/projets" className={pathname === '/projets' ? `${styles.link} ${styles.active}` : styles.link}>
             Projets
           </Link>
         </li>
         <li>
           <Link href="/a_propos" className={pathname === '/a_propos' ? `${styles.link} ${styles.active}` : styles.link}>
             À propos
           </Link>
         </li>
         <li>
           <Link href="/contact" className={pathname === '/contact' ? `${styles.link} ${styles.active}` : styles.link}>
             Contact
           </Link>
          </li>
          <li>
           <Link href="/formation" className={pathname === '/formation' ? `${styles.link} ${styles.active}` : styles.link}>
             Formation
           </Link>
         </li>
       </ul>
     </div>
   </nav>
 )
}