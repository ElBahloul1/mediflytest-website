import type { Metadata } from "next";
import { Fraunces, Plus_Jakarta_Sans, IBM_Plex_Mono } from "next/font/google";
import "./globals.css";

const fraunces = Fraunces({
  subsets: ["latin"],
  variable: "--font-fraunces",
  weight: ["400", "500", "600", "700"],
  style: ["normal", "italic"],
  display: "swap",
});

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-jakarta",
  weight: ["400", "500", "600", "700", "800"],
  display: "swap",
});

const mono = IBM_Plex_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
  weight: ["400", "500"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Medi Fly Airlines Expert | Nettoyage, Événementiel, Aérien",
  description:
    "Medi Fly, votre partenaire polyvalent en services aux entreprises : nettoyage professionnel, événementiel et expertise aérienne, partout au Maroc.",
  keywords: [
    "Medi Fly",
    "nettoyage professionnel Maroc",
    "nettoyage industriel",
    "nettoyage de bureaux",
    "nettoyage fin de chantier",
    "désinfection",
    "aérien",
    "événementiel",
  ],
  openGraph: {
    title: "Medi Fly Airlines Expert",
    description:
      "Votre partenaire polyvalent en services aux entreprises : nettoyage, événementiel, aérien.",
    locale: "fr_FR",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="fr">
      <body
        className={`${fraunces.variable} ${jakarta.variable} ${mono.variable} font-body antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
