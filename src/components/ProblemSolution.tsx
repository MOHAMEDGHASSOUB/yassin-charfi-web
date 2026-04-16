import styles from "./ProblemSolution.module.css";

const problems = [
  "Vous cherchez des histoires qui vont au-delà du divertissement",
  "Vous voulez des personnages qui luttent, doutent, et grandissent vraiment",
  "Vous êtes fatigué des romans prévisibles sans profondeur émotionnelle",
];

const solutions = [
  { icon: "✦", title: "Profondeur émotionnelle", text: "Chaque roman explore des vérités humaines universelles à travers des destins singuliers." },
  { icon: "◈", title: "Univers riches et cohérents", text: "Du Maroc à des royaumes fantastiques — des mondes construits avec soin et précision." },
  { icon: "◇", title: "Des récits qui restent", text: "Ces histoires ne vous lâchent pas à la dernière page. Elles continuent de résonner en vous." },
];

export default function ProblemSolution() {
  return (
    <section className={`section ${styles.section}`} id="pourquoi">
      <div className="container">
        <div className={styles.grid}>
          {/* Problem column */}
          <div className={styles.problemCol}>
            <span className="text-label" data-animate>Le constat</span>
            <h2 className={`text-heading-2 ${styles.h2}`} data-animate data-animate-delay="1">
              La plupart des romans<br />
              <em>vous laissent indifférent.</em>
            </h2>
            <p className="text-body-lg" data-animate data-animate-delay="2">
              Trop de livres promettent beaucoup et délivrent peu. Des intrigues creuses,
              des personnages sans âme, une émotion de façade. Vous méritez mieux.
            </p>
            <ul className={styles.problemList} data-animate data-animate-delay="3">
              {problems.map((p) => (
                <li key={p} className={styles.problemItem}>
                  <span className={styles.problemX}>✕</span>
                  <span>{p}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Solution column */}
          <div className={styles.solutionCol}>
            <div className={styles.solutionCard} data-animate data-animate-delay="2">
              <span className="text-label">La solution</span>
              <h3 className={`text-heading-3 ${styles.h3}`}>
                Des romans conçus pour vous transformer
              </h3>
              <div className={styles.solutionItems}>
                {solutions.map((s) => (
                  <div key={s.title} className={styles.solutionItem}>
                    <span className={styles.solutionIcon}>{s.icon}</span>
                    <div>
                      <strong className={styles.solutionTitle}>{s.title}</strong>
                      <p className={styles.solutionText}>{s.text}</p>
                    </div>
                  </div>
                ))}
              </div>
              <a href="#livres" className="btn btn-primary btn-lg" style={{ marginTop: "2rem" }}>
                Commencer à lire →
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
