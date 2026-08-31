import type { Metadata, Viewport } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: {
    default: "RetrouveMoi Benin — Retrouvez vos documents perdus",
    template: "%s | RetrouveMoi Benin",
  },
  description:
    "Plateforme citoyenne beninoise pour retrouver vos pieces d'identite perdues : CIP, passeport, permis de conduire, carte grise. Gratuit et securise.",
  keywords: [
    "CIP perdue Benin",
    "passeport perdu Benin",
    "permis perdu Benin",
    "document perdu Cotonou",
    "document trouve Benin",
    "retrouver document identite",
  ],
  authors: [{ name: "RetrouveMoi Benin" }],
  openGraph: {
    type: "website",
    locale: "fr_BJ",
    siteName: "RetrouveMoi Benin",
    title: "RetrouveMoi Benin — Retrouvez vos documents perdus",
    description:
      "Plateforme citoyenne beninoise pour retrouver vos pieces d'identite perdues. Gratuit et securise.",
  },
  twitter: {
    card: "summary_large_image",
    title: "RetrouveMoi Benin",
    description:
      "Plateforme citoyenne beninoise pour retrouver vos pieces d'identite perdues.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export const viewport: Viewport = {
  themeColor: "#f8faf8",
  width: "device-width",
  initialScale: 1,
  maximumScale: 1,
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="fr">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;800;900&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="min-h-screen">
        <div className="min-h-screen relative">
          {children}
        </div>
      </body>
    </html>
  );
}
