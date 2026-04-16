import styles from "./TrustStrip.module.css";

const stats = [
  { value: "7", label: "Romans publiés" },
  { value: "10K+", label: "Lecteurs" },
  { value: "4.8★", label: "Note moyenne" },
  { value: "2", label: "Langues" },
];

const platforms = ["Amazon Kindle", "Google Play Books", "Gumroad", "Kobo"];

export default function TrustStrip() {
  return (
    <section className={styles.strip}>
      <div className={`container ${styles.inner}`}>
        {stats.map((s) => (
          <div key={s.label} className={styles.stat}>
            <span className={styles.value}>{s.value}</span>
            <span className={styles.label}>{s.label}</span>
          </div>
        ))}
        <div className={styles.dividerV} />
        <div className={styles.platforms}>
          <span className={styles.platformLabel}>Disponible sur</span>
          {platforms.map((p) => (
            <span key={p} className={styles.platform}>{p}</span>
          ))}
        </div>
      </div>
    </section>
  );
}
