import styles from "./Footer.module.css";

export default function Footer() {

        return(
        <footer className={styles.footer}>
            <p>© {new Date().getFullYear()} Steve SAUNIER</p>
            <p className={styles.links}>
                <a href="">Linkedin</a>
                <a href="">Github</a>
                <a href="">OpenClassRoom</a>
            </p>
            <p>Aura Web © {new Date().getFullYear()}</p>
        </footer>
        )
};
