"use client";
import { useEffect, useRef } from "react";
import styles from "./Hero.module.css";

export default function Hero() {
  const bgRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handler = (e: MouseEvent) => {
      if (!bgRef.current) return;
      const x = (e.clientX / window.innerWidth - 0.5) * 12;
      const y = (e.clientY / window.innerHeight - 0.5) * 12;
      bgRef.current.style.transform = `translate(${x}px, ${y}px) scale(1.05)`;
    };
    window.addEventListener("mousemove", handler, { passive: true });
    return () => window.removeEventListener("mousemove", handler);
  }, []);

  return (
    <section className={styles.hero} id="accueil">
      {/* Background image with parallax */}
      <div className={styles.bgWrap}>
        <div
          ref={bgRef}
          className={styles.bg}
          style={{
            backgroundImage: `url(https://i0.wp.com/yassincharfi.com/wp-content/uploads/2026/01/1-1-2.png)`,
          }}
        />
        <div className={styles.bgOverlay} />
      </div>

      {/* Noise grain */}
      <div className={styles.grain} />

      <div className={`container ${styles.content}`}>
        <div className={styles.eyebrow} data-animate data-animate-delay="1">
          <span className="text-label">Auteur & Écrivain</span>
          <span className={styles.eyebrowDot} />
          <span className="text-label" style={{ color: "var(--color-text-muted)" }}>Depuis 2020</span>
        </div>

        <h1 className={`${styles.headline} text-display`} data-animate data-animate-delay="2">
          Des histoires qui
          <br />
          <em className={styles.em}>vous transforment.</em>
        </h1>

        <p className={`${styles.sub} text-body-lg`} data-animate data-animate-delay="3">
          Du Maroc aux confins de l&apos;imaginaire — plongez dans des univers qui questionnent,
          bouleversent et redéfinissent ce que vous croyez connaître.
        </p>

        <div className={styles.actions} data-animate data-animate-delay="4">
          <a href="#livres" id="hero-cta-primary" className="btn btn-primary btn-lg">
            Découvrir les romans →
          </a>
          <a href="#auteur" id="hero-cta-secondary" className="btn btn-ghost btn-lg">
            En savoir plus
          </a>
        </div>

        <div className={styles.microcopy} data-animate data-animate-delay="5">
          <span>📥 Téléchargement instantané</span>
          <span className={styles.sep}>·</span>
          <span>🔒 Paiement sécurisé</span>
          <span className={styles.sep}>·</span>
          <span>✦ Dès 10€</span>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className={styles.scrollHint}>
        <div className={styles.scrollLine} />
        <span className={styles.scrollLabel}>Défiler</span>
      </div>
    </section>
  );
}
