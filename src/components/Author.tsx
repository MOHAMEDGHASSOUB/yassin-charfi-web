import styles from "./Author.module.css";

export default function Author() {
  return (
    <section className={`section section-dark ${styles.section}`} id="auteur">
      <div className="container">
        <div className={styles.grid}>
          {/* Portrait */}
          <div className={styles.portraitCol} data-animate>
            <div className={styles.portraitWrap}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="https://yassincharfi.com/wp-content/uploads/2025/02/DALL%C2%B7E-2025-02-13-17.51.10-A-highly-professional-and-charismatic-headshot-of-a-writer-in-his-thirties-named-Yassin.-He-has-short-dark-hair-a-well-groomed-beard-and-is-wearing-a.webp"
                alt="Portrait de Yassin Charfi, auteur"
                className={styles.portrait}
              />
              <div className={styles.portraitGlow} />
            </div>
            <div className={styles.portraitCaption}>
              <span className={styles.captionName}>Yassin Charfi</span>
              <span className={styles.captionRole}>Auteur & Écrivain</span>
            </div>
          </div>

          {/* Story */}
          <div className={styles.storyCol}>
            <span className="text-label" data-animate>L&apos;auteur</span>

            <h2 className={`text-heading-2 ${styles.h2}`} data-animate data-animate-delay="1">
              On ne naît pas écrivain,
              <br />
              <em className={styles.em}>on le devient.</em>
            </h2>

            <div className={styles.quote} data-animate data-animate-delay="2">
              <span className={styles.quoteMarks}>&ldquo;</span>
              <p className={styles.quoteText}>
                Il existe des lieux en apparence anodins, mais dont la simple existence suffit à
                ébranler votre âme en remettant en question vos certitudes les plus profondes.
              </p>
            </div>

            <div className={styles.story} data-animate data-animate-delay="3">
              <p>
                Yassin Charfi est né de la conviction que chaque vie humaine renferme une histoire
                qui mérite d'être racontée. Ancien aide-soignant, il a passé des années aux côtés
                des personnes âgées — à écouter leurs récits, leurs regrets, leurs joies — et c'est
                dans ces instants silencieux que sa vocation d'écrivain a pris racine.
              </p>
              <p>
                Aujourd&apos;hui, il écrit des romans qui ne se limitent pas à des récits ordinaires.
                Ses histoires dévoilent des vérités profondes, portées par des émotions brutes et des
                personnages confrontés à des dilemmes intenses. Du fantastique à la fantasy, du
                thriller au roman contemporain — il explore tous les genres avec la même exigence.
              </p>
              <p>
                <strong style={{ color: "var(--color-text-primary)" }}>Sa mission :</strong> vous
                offrir des œuvres qui éveillent des questionnements profonds et redéfinissent les
                attentes du lecteur.
              </p>
            </div>

            <div className={styles.socials} data-animate data-animate-delay="4">
              <a
                href="https://yassincharfi.com/reseaux-sociaux/"
                target="_blank"
                rel="noopener noreferrer"
                className={`btn btn-ghost ${styles.socialBtn}`}
              >
                Suivre sur Instagram
              </a>
              <div className={styles.socialStats}>
                <div className={styles.socialStat}>
                  <span className={styles.socialStatVal}>Instagram</span>
                  <span className={styles.socialStatLabel}>·</span>
                  <span className={styles.socialStatVal}>TikTok</span>
                  <span className={styles.socialStatLabel}>·</span>
                  <span className={styles.socialStatVal}>Facebook</span>
                </div>
                <span className={styles.socialNote}>Présent sur toutes les plateformes</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
