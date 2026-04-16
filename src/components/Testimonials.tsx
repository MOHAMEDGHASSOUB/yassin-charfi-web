import styles from "./Testimonials.module.css";

const testimonials = [
  {
    id: 1,
    name: "Meriem B.",
    location: "Casablanca",
    book: "Le Royaume d'Assia",
    rating: 5,
    text: "Je n'avais pas prévu de tout lire d'une traite. J'ai commencé à 21h et je me suis retrouvée à 3h du matin, incapable de m'arrêter. Le Royaume d'Assia est une œuvre puissante, dense, avec une héroïne dont je n'oublierai jamais l'audace.",
    avatar: "M",
  },
  {
    id: 2,
    name: "Karim L.",
    location: "Paris",
    book: "ADHAN",
    rating: 5,
    text: "ADHAN m'a touché profondément. L'histoire d'un enfant confronté à l'abandon et qui grandit avec résilience — c'est universel. Yassin Charfi écrit avec une précision émotionnelle rare.",
    avatar: "K",
  },
  {
    id: 3,
    name: "Salma A.",
    location: "Lyon",
    book: "Un Parfum de Menthe",
    rating: 5,
    text: "Ce roman m'a rappelé les histoires que me racontait ma grand-mère. Il y a quelque chose de très authentique dans la façon dont Yassin décrit le Maroc — ses odeurs, ses couleurs, ses non-dits.",
    avatar: "S",
  },
  {
    id: 4,
    name: "Hamid R.",
    location: "Montréal",
    book: "Until One Million",
    rating: 5,
    text: "Un roman qui vous donne envie de dépasser vos propres limites. J'ai adoré la complexité du personnage principal — ambitieuse sans être manichéenne. Une belle surprise.",
    avatar: "H",
  },
  {
    id: 5,
    name: "Zineb M.",
    location: "Rabat",
    book: "Le Royaume d'Assia",
    rating: 5,
    text: "Je recommande les romans de Yassin à toutes mes amies lectrices. Il y a un vrai souffle littéraire dans ses œuvres — une ambition narrative qu'on ne voit pas assez chez les auteurs indépendants.",
    avatar: "Z",
  },
  {
    id: 6,
    name: "Youssef K.",
    location: "Bruxelles",
    book: "ADHAN",
    rating: 5,
    text: "L'édition anglaise d'ADHAN est parfaitement traduite. J'ai partagé le livre avec mon fils qui ne lit qu'en anglais — il l'a dévoré en deux jours. C'est exactement le genre de littérature dont on a besoin.",
    avatar: "Y",
  },
];

export default function Testimonials() {
  return (
    <section className={`section ${styles.section}`} id="temoignages">
      <div className="container">
        <div className={styles.header} data-animate>
          <span className="text-label">Témoignages</span>
          <h2 className={`text-heading-2 ${styles.h2}`}>
            Ce que disent{" "}
            <em className={styles.em}>les lecteurs</em>
          </h2>
          <p className="text-body-lg" style={{ maxWidth: "500px", margin: "0 auto" }}>
            Des milliers de lecteurs ont déjà découvert ces univers. Voici ce qu'ils en pensent.
          </p>
        </div>

        <div className={styles.grid}>
          {testimonials.map((t, i) => (
            <div
              key={t.id}
              className={styles.card}
              data-animate
              data-animate-delay={String((i % 3) + 1)}
            >
              <div className={styles.stars}>
                {"★".repeat(t.rating)}
              </div>
              <p className={styles.text}>&ldquo;{t.text}&rdquo;</p>
              <div className={styles.footer}>
                <div className={styles.avatar}>{t.avatar}</div>
                <div className={styles.meta}>
                  <span className={styles.name}>{t.name}</span>
                  <span className={styles.detail}>
                    {t.location} · <em>{t.book}</em>
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className={styles.cta} data-animate>
          <p className={styles.ctaText}>
            Rejoignez la communauté de lecteurs qui ont découvert ces univers
          </p>
          <a href="#livres" className="btn btn-primary btn-lg">
            Commencer à lire →
          </a>
        </div>
      </div>
    </section>
  );
}
