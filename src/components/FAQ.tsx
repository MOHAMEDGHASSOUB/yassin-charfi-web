"use client";
import { useState } from "react";
import styles from "./FAQ.module.css";

const faqs = [
  {
    q: "Comment se passe le téléchargement d'un ebook ?",
    a: "Après votre achat, vous recevez immédiatement un lien de téléchargement par email. Le fichier est au format PDF ou EPUB, compatible avec tous les appareils — téléphone, tablette, liseuse ou ordinateur. Le processus prend moins de deux minutes.",
  },
  {
    q: "Les ebooks sont-ils disponibles en anglais ?",
    a: "Oui ! Le roman ADHAN est disponible en version française et en version anglaise. Les autres titres sont actuellement en français. Des traductions anglaises sont en preparation — abonnez-vous à la newsletter pour être informé en priorité.",
  },
  {
    q: "Puis-je offrir un ebook à quelqu'un ?",
    a: "Absolument. Lors de votre achat, vous pouvez simplement transmettre le lien de téléchargement à la personne de votre choix. C'est un cadeau culturel parfait pour un proche qui aime lire.",
  },
  {
    q: "Y a-t-il une garantie de satisfaction ?",
    a: "Oui. Si pour une quelconque raison vous n'êtes pas satisfait de votre achat dans les 7 jours suivant la commande, contactez-nous via la page contact et nous trouverons une solution.",
  },
  {
    q: "Comment puis-je suivre les nouvelles sorties ?",
    a: "Inscrivez-vous à la newsletter ci-dessous — c'est le meilleur moyen d'être informé des nouvelles sorties en avant-première, d'accéder à des extraits exclusifs et de bénéficier d'offres réservées aux abonnés.",
  },
  {
    q: "Les romans sont-ils adaptés à tous les âges ?",
    a: "Les romans de Yassin Charfi s'adressent à un public adulte et adolescent (15 ans et plus). Les thèmes explorés — l'identité, l'amour, l'ambition, la perte — sont traités avec profondeur et maturité, sans contenu explicitement violent ou sexuel.",
  },
];

export default function FAQ() {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <section className={`section ${styles.section}`} id="faq">
      <div className="container">
        <div className={styles.header} data-animate>
          <span className="text-label">Questions fréquentes</span>
          <h2 className={`text-heading-2 ${styles.h2}`}>
            Tout ce que vous devez
            <br />
            <em className={styles.em}>savoir avant d&apos;acheter</em>
          </h2>
        </div>

        <div className={styles.list}>
          {faqs.map((faq, i) => (
            <div
              key={i}
              className={`${styles.item} ${open === i ? styles.itemOpen : ""}`}
              data-animate
              data-animate-delay={String((i % 3) + 1)}
            >
              <button
                id={`faq-${i}`}
                className={styles.question}
                onClick={() => setOpen(open === i ? null : i)}
                aria-expanded={open === i}
              >
                <span className={styles.questionText}>{faq.q}</span>
                <span className={`${styles.icon} ${open === i ? styles.iconOpen : ""}`}>
                  +
                </span>
              </button>
              <div
                className={styles.answer}
                style={{ maxHeight: open === i ? "300px" : "0" }}
              >
                <p>{faq.a}</p>
              </div>
            </div>
          ))}
        </div>

        <div className={styles.footer} data-animate>
          <p className={styles.footerText}>
            Une autre question ? Nous sommes là pour vous aider.
          </p>
          <a
            href="https://yassincharfi.com/contact/"
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-ghost"
          >
            Contacter Yassin
          </a>
        </div>
      </div>
    </section>
  );
}
