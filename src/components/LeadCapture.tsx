"use client";
import { useState } from "react";
import styles from "./LeadCapture.module.css";

export default function LeadCapture() {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;
    setStatus("loading");
    // Simulate async form submission
    await new Promise((r) => setTimeout(r, 1200));
    setStatus("success");
    setEmail("");
  };

  return (
    <section className={styles.section} id="offre-gratuite">
      <div className={styles.bgGlow} />
      <div className="container">
        <div className={styles.inner}>
          <div className={styles.left} data-animate>
            <span className="text-label">Cadeau pour vous</span>
            <h2 className={`text-heading-2 ${styles.h2}`}>
              Recevez le premier chapitre
              <br />
              <em className={styles.em}>gratuitement</em>
            </h2>
            <p className="text-body-lg" style={{ maxWidth: "480px" }}>
              Abonnez-vous à la newsletter de Yassin Charfi et recevez immédiatement le premier
              chapitre d&apos;<strong style={{ color: "var(--color-text-primary)" }}>ADHAN</strong>,
              son roman initiatique — ainsi que des extraits exclusifs, des coulisses d&apos;écriture
              et les sorties en avant-première.
            </p>

            <ul className={styles.benefits}>
              {[
                "Premier chapitre d'ADHAN offert immédiatement",
                "Extraits exclusifs des prochains romans",
                "Coulisses de l'écriture et du processus créatif",
                "Offres réservées aux abonnés",
              ].map((b) => (
                <li key={b} className={styles.benefit}>
                  <span className={styles.check}>✦</span>
                  <span>{b}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className={styles.right} data-animate data-animate-delay="2">
            <div className={styles.formCard}>
              <div className={styles.formHeader}>
                <span className={styles.bookIcon}>📖</span>
                <div>
                  <p className={styles.formTitle}>Votre cadeau vous attend</p>
                  <p className={styles.formSub}>Rejoignez plus de 2 000 lecteurs</p>
                </div>
              </div>

              {status === "success" ? (
                <div className={styles.successState}>
                  <span className={styles.successIcon}>✓</span>
                  <p className={styles.successTitle}>Bienvenue dans la communauté !</p>
                  <p className={styles.successText}>
                    Vérifiez votre boîte mail — votre premier chapitre est en route.
                  </p>
                </div>
              ) : (
                <form id="newsletter-form" onSubmit={handleSubmit} className={styles.form}>
                  <div className={styles.field}>
                    <label htmlFor="email-input" className={styles.label}>
                      Votre adresse email
                    </label>
                    <input
                      id="email-input"
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="vous@exemple.com"
                      className={styles.input}
                      required
                    />
                  </div>

                  <button
                    type="submit"
                    id="newsletter-submit"
                    className={`btn btn-primary btn-lg ${styles.submitBtn}`}
                    disabled={status === "loading"}
                  >
                    {status === "loading" ? (
                      <span className={styles.spinner} />
                    ) : (
                      "Recevoir mon chapitre gratuit →"
                    )}
                  </button>

                  <p className={styles.privacy}>
                    🔒 Vos données sont protégées. Désinscription à tout moment.
                  </p>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
