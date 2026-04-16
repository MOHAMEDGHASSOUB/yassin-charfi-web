import styles from "./FinalCTA.module.css";

export default function FinalCTA() {
  return (
    <section className={styles.section} id="commencer">
      {/* Background art using client's existing hero image */}
      <div className={styles.bg} />
      <div className={styles.overlay} />

      <div className={`container ${styles.content}`}>
        <div className={styles.inner} data-animate>
          <span className="text-label" style={{ color: "rgba(196,160,92,0.6)" }}>
            Votre prochain roman vous attend
          </span>

          <h2 className={`text-display ${styles.headline}`}>
            Quelle histoire allez-vous
            <br />
            <em className={styles.em}>vivre ce soir ?</em>
          </h2>

          <p className={`text-body-lg ${styles.sub}`}>
            Chaque grand voyage commence par une première page. Choisissez votre roman,
            téléchargez-le en secondes, et laissez Yassin Charfi vous emmener là où vous
            ne vous attendiez pas à aller.
          </p>

          <div className={styles.actions}>
            <a
              href="#livres"
              id="final-cta-primary"
              className={`btn btn-primary btn-lg ${styles.primaryBtn}`}
            >
              Voir tous les romans →
            </a>
            <a
              href="#offre-gratuite"
              id="final-cta-secondary"
              className="btn btn-ghost btn-lg"
            >
              Commencer gratuitement
            </a>
          </div>

          <div className={styles.trust}>
            <span>📥 Téléchargement instantané</span>
            <span>·</span>
            <span>🔒 Paiement sécurisé</span>
            <span>·</span>
            <span>✦ Satisfait ou remboursé 7 jours</span>
          </div>
        </div>
      </div>
    </section>
  );
}
