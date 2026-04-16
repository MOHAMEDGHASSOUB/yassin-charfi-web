import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Yassin Charfi — Auteur & Écrivain | Romans & Ebooks",
  description:
    "Plongez dans les univers de Yassin Charfi — fantasy, thrillers et romans contemporains qui questionnent, bouleversent et redéfinissent les attentes du lecteur. Découvrez ses ebooks dès aujourd'hui.",
  keywords: "Yassin Charfi, auteur marocain, ebooks, roman fantasy, thriller, roman contemporain, ADHAN, Le Royaume d'Assia",
  openGraph: {
    title: "Yassin Charfi — Auteur & Écrivain",
    description: "Des histoires qui questionnent, bouleversent et redéfinissent les attentes du lecteur.",
    url: "https://yassincharfi.com",
    siteName: "Yassin Charfi",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Yassin Charfi — Auteur & Écrivain",
    description: "Des histoires qui questionnent, bouleversent et redéfinissent les attentes du lecteur.",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="fr">
      <body>{children}</body>
    </html>
  );
}
