import styles from "./Products.module.css";

const products = [
  {
    id: "adhan",
    title: "ADHAN",
    genre: "Roman initiatique",
    pages: "239 pages",
    lang: "Français / Anglais",
    tagline: "Quand l'espoir renait là où personne ne l'attendait",
    description:
      "Né de l'union entre Imran et James, Adhan voit le jour à Casablanca. Abandonné par son père, il grandit avec résilience, guidé par une tante aimante. Une série d'aventures enrichissantes transforment sa vision du monde.",
    price: "10€",
    cover: "https://i0.wp.com/yassincharfi.com/wp-content/uploads/2026/01/ChatGPT-Image-16-janv.-2026-13_47_21.png",
    featured: false,
    badge: null,
  },
  {
    id: "assia",
    title: "LE ROYAUME D'ASSIA",
    genre: "Fantasy épique",
    pages: "282 pages",
    lang: "Français",
    tagline: "Et si l'amour pouvait renverser l'ordre établi ?",
    description:
      "Dans un royaume fantastique où la magie et la politique s'affrontent, une femme va tout risquer pour renverser un empire. Un roman épique sur le pouvoir, l'amour et la liberté.",
    price: "10€",
    cover: "https://i0.wp.com/yassincharfi.com/wp-content/uploads/2026/01/ChatGPT-Image-16-janv.-2026-14_06_04.png",
    featured: true,
    badge: "Best Seller",
  },
  {
    id: "million",
    title: "UNTIL ONE MILLION",
    genre: "Roman contemporain",
    pages: "Disponible",
    lang: "Français",
    tagline: "Ce qu'elle s'apprête à faire, nul ne pourra l'oublier",
    description:
      "L'histoire d'une ambition sans limites dans un monde où les règles sont faites pour être brisées. Un roman sur la réussite, le sacrifice et ce que l'on est prêt à faire pour atteindre ses rêves.",
    price: "10€",
    cover: "https://i0.wp.com/yassincharfi.com/wp-content/uploads/2026/01/ChatGPT-Image-16-janv.-2026-13_51_50.png",
    featured: false,
    badge: null,
  },
  {
    id: "menthe",
    title: "UN PARFUM DE MENTHE",
    genre: "Roman d'amour",
    pages: "Disponible",
    lang: "Français",
    tagline: "Quand un amour interdit défie les règles établies",
    description:
      "Sabaäl, étudiante à l'Université Hassan II de Casablanca, rencontre un jeune vendeur de menthe. Une histoire d'amour impossible qui défie toutes les conventions sociales du Maroc contemporain.",
    price: "10€",
    cover: "https://i0.wp.com/yassincharfi.com/wp-content/uploads/2026/01/ChatGPT-Image-16-janv.-2026-13_47_21.png",
    featured: false,
    badge: null,
  },
];

export default function Products() {
  return (
    <section className={`section section-dark ${styles.section}`} id="livres">
      <div className="container">
        <div className={styles.header} data-animate>
          <span className="text-label">Bibliothèque</span>
          <h2 className={`text-heading-2 ${styles.h2}`}>
            Les romans de<br />
            <em className={styles.em}>Yassin Charfi</em>
          </h2>
          <p className="text-body-lg" style={{ maxWidth: "560px", margin: "0 auto" }}>
            Chaque roman est une invitation à un voyage intérieur. 
            Choisissez celui qui vous appelle.
          </p>
        </div>

        <div className={styles.grid}>
          {products.map((p, i) => (
            <article
              key={p.id}
              className={`${styles.card} ${p.featured ? styles.featured : ""}`}
              data-animate
              data-animate-delay={String(i + 1)}
              id={`product-${p.id}`}
            >
              {p.badge && <span className={styles.badge}>{p.badge}</span>}

              <div className={styles.coverWrap}>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={p.cover}
                  alt={`Couverture de ${p.title}`}
                  className={styles.cover}
                  loading="lazy"
                />
                <div className={styles.coverOverlay} />
              </div>

              <div className={styles.body}>
                <div className={styles.meta}>
                  <span className={styles.genre}>{p.genre}</span>
                  {p.pages !== "Disponible" && (
                    <span className={styles.pages}>{p.pages}</span>
                  )}
                  <span className={styles.lang}>{p.lang}</span>
                </div>

                <h3 className={`${styles.title} text-heading-3`}>{p.title}</h3>
                <p className={styles.tagline}>&ldquo;{p.tagline}&rdquo;</p>
                <p className={styles.desc}>{p.description}</p>

                <div className={styles.footer}>
                  <span className={styles.price}>{p.price}</span>
                  <a
                    href={`https://yassincharfi.com/ebook/`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn-primary"
                    id={`cta-${p.id}`}
                  >
                    Obtenir le livre →
                  </a>
                </div>

                <p className={styles.reassure}>
                  📥 Téléchargement instantané &nbsp;·&nbsp; 🔒 Paiement sécurisé
                </p>
              </div>
            </article>
          ))}
        </div>

        <div className={styles.allCta} data-animate>
          <a
            href="https://yassincharfi.com/ebook/"
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-ghost btn-lg"
          >
            Voir toute la bibliographie →
          </a>
        </div>
      </div>
    </section>
  );
}
