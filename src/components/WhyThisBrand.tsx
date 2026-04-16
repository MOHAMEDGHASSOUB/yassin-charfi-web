import styles from "./WhyThisBrand.module.css";

const usps = [
  {
    icon: "◍",
    title: "Des univers authentiques",
    text: "Inspirés de cultures réelles — le Maroc, ses traditions, ses contradictions — ces romans sont ancrés dans une vérité que vous ressentez à chaque page.",
  },
  {
    icon: "◎",
    title: "Une voix littéraire singulière",
    text: "Ni copie d'un best-seller, ni roman générique. Une voix qui lui appartient entièrement, construite sur des années de lecture et d'observation humaine.",
  },
  {
    icon: "◉",
    title: "Des personnages complexes",
    text: "Pas de héros parfaits. Des hommes et des femmes qui doutent, qui tombent, qui se relèvent — des personnages que vous n'oublierez pas.",
  },
  {
    icon: "○",
    title: "De la fantasy au contemporain",
    text: "Un catalogue varié pour tous les lecteurs — qu'ils préfèrent l'escapisme d'un royaume fantastique ou la profondeur d'une histoire ancrée dans la réalité.",
  },
];

export default function WhyThisBrand() {
  return (
    <section className={`section ${styles.section}`} id="pourquoi-nous">
      <div className="container">
        <div className={styles.layout}>
          <div className={styles.left} data-animate>
            <span className="text-label">Pourquoi Yassin Charfi</span>
            <h2 className={`text-heading-2 ${styles.h2}`}>
              Ce qui rend ces romans
              <br />
              <em className={styles.em}>inoubliables</em>
            </h2>
            <p className="text-body-lg">
              Des milliers de romans sont publiés chaque année.
              Seule une poignée reste gravée dans la mémoire des lecteurs.
              Voici pourquoi ceux-ci en font partie.
            </p>

            <a href="#livres" className="btn btn-primary btn-lg" style={{ marginTop: "2rem" }}>
              Choisir mon roman →
            </a>
          </div>

          <div className={styles.right}>
            {usps.map((u, i) => (
              <div
                key={u.title}
                className={styles.usp}
                data-animate
                data-animate-delay={String(i + 1)}
              >
                <span className={styles.uspIcon}>{u.icon}</span>
                <div>
                  <h3 className={styles.uspTitle}>{u.title}</h3>
                  <p className={styles.uspText}>{u.text}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
