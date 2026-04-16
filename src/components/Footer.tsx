import styles from "./Footer.module.css";

const navLinks = [
  { label: "Romans", href: "#livres" },
  { label: "À propos", href: "#auteur" },
  { label: "Témoignages", href: "#temoignages" },
  { label: "FAQ", href: "#faq" },
  { label: "Newsletter", href: "#offre-gratuite" },
];

const externalLinks = [
  { label: "Ebooks", href: "https://yassincharfi.com/ebook/" },
  { label: "Livres audio", href: "https://yassincharfi.com/livre-audio/" },
  { label: "Journal", href: "https://yassincharfi.com/journal/" },
  { label: "Contact", href: "https://yassincharfi.com/contact/" },
];

const socials = [
  { label: "Instagram", href: "https://instagram.com/", icon: "◉" },
  { label: "TikTok", href: "https://tiktok.com/", icon: "◎" },
  { label: "Facebook", href: "https://facebook.com/", icon: "◍" },
];

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={styles.top}>
        <div className="container">
          <div className={styles.grid}>
            {/* Brand */}
            <div className={styles.brand}>
              <a href="#" className={styles.logo}>Yassin Charfi</a>
              <p className={styles.tagline}>
                On ne naît pas écrivain,<br />
                <em>on le devient.</em>
              </p>
              <div className={styles.socials}>
                {socials.map((s) => (
                  <a
                    key={s.label}
                    href={s.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={styles.social}
                    aria-label={s.label}
                  >
                    {s.icon}
                  </a>
                ))}
              </div>
            </div>

            {/* Navigation */}
            <div className={styles.col}>
              <span className={styles.colTitle}>Navigation</span>
              <nav>
                {navLinks.map((l) => (
                  <a key={l.label} href={l.href} className={styles.link}>{l.label}</a>
                ))}
              </nav>
            </div>

            {/* External */}
            <div className={styles.col}>
              <span className={styles.colTitle}>Liens</span>
              <nav>
                {externalLinks.map((l) => (
                  <a
                    key={l.label}
                    href={l.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={styles.link}
                  >
                    {l.label}
                  </a>
                ))}
              </nav>
            </div>

            {/* CTA */}
            <div className={styles.col}>
              <span className={styles.colTitle}>Commencer à lire</span>
              <p className={styles.colText}>
                Téléchargez votre premier roman dès maintenant. Instantané. Sécurisé.
              </p>
              <a
                href="#livres"
                className={`btn btn-primary ${styles.footerCta}`}
              >
                Voir les romans →
              </a>
            </div>
          </div>
        </div>
      </div>

      <div className={styles.bottom}>
        <div className="container">
          <div className={styles.bottomInner}>
            <span className={styles.copy}>
              © {new Date().getFullYear()} Yassin Charfi. Tous droits réservés.
            </span>
            <div className={styles.bottomLinks}>
              <a href="https://yassincharfi.com/contact/" target="_blank" rel="noopener noreferrer" className={styles.bottomLink}>
                Mentions légales
              </a>
              <a href="https://yassincharfi.com/contact/" target="_blank" rel="noopener noreferrer" className={styles.bottomLink}>
                Confidentialité
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
