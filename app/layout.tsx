import type { Metadata } from "next";
import { Footer, Header } from "../components/site";
import { studio } from "../content/studio";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL(studio.url),
  title: { default: "Dewpicked — Oberoende rollspelsupplevelser", template: "%s | Dewpicked" },
  description: studio.description,
  openGraph: {
    title: "Dewpicked",
    siteName: "Dewpicked",
    description: studio.description,
    type: "website",
    locale: "sv_SE",
    images: [{ url: studio.image, alt: "Ett kalt träd i en dimmig skog." }],
  },
  twitter: { card: "summary_large_image" },
};

export default function Layout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="sv">
      <body>
        <a className="skip" href="#main">Hoppa till innehållet</a>
        <Header />
        <main id="main">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
