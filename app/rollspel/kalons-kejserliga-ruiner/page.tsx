import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { kalon } from "../../../content/kalon";
import styles from "./product.module.css";

export const metadata: Metadata = {
  title: kalon.title,
  description: kalon.description,
  alternates: { canonical: kalon.path },
  openGraph: {
    title: kalon.title,
    description: kalon.description,
    url: kalon.path,
    siteName: "Dewpicked",
    locale: "sv_SE",
    type: "website",
    images: [{ url: "/images/kalon/delningsbild.jpg", width: 1200, height: 630, alt: "Omslaget till Kalons Kejserliga Ruiner" }],
  },
};

export default function KalonPage() {
  return (
    <article lang="sv" className={styles.product}>
      <header className={styles.hero}>
        <div className={`frame ${styles.heroGrid}`}>
          <div className={styles.heroCopy}>
            <Link className={styles.back} href="/#projects">← Rollspel</Link>
            <p className="eyebrow">{kalon.publisher} · Rollspelsäventyr</p>
            <h1>{kalon.title}</h1>
            <p className={styles.lead}>{kalon.presentation[0]}</p>
            <a className="hero-link" href="#aventyrsinfo">Om äventyret <span aria-hidden="true">↓</span></a>
          </div>
          <Image
            className={styles.cover}
            src="/images/kalon/omslag.webp"
            alt="Omslag till Kalons Kejserliga Ruiner med en stenruin framför skog och dimmiga berg. Den röda logotypen visar att äventyret är ett tillbehör till Drakar och Demoner."
            width={1055}
            height={1491}
            sizes="(max-width: 760px) min(78vw, 360px), (max-width: 1200px) 36vw, 410px"
            preload
          />
        </div>
      </header>
      <div className={`frame ${styles.grid}`} id="aventyrsinfo">
        <section className={styles.story} aria-labelledby="kalon-story">
          <h2 id="kalon-story">Bortom Getskogen</h2>
          {kalon.presentation.slice(1).map(paragraph => <p key={paragraph}>{paragraph}</p>)}
        </section>
        <section className={styles.details} aria-labelledby="kalon-details">
          <h2 id="kalon-details">Produktinformation</h2>
          <dl>
            {kalon.details.map(([label, value]) => (
              <div key={label}>
                <dt>{label}</dt>
                <dd>{value}</dd>
              </div>
            ))}
          </dl>
          <p className={styles.availability}>Äventyret blir tillgängligt som kostnadsfri PDF utan registrering.</p>
        </section>
      </div>
      <section className={`frame ${styles.disclosures}`} aria-labelledby="kalon-license">
        <h2 id="kalon-license">Licens</h2>
        <p>{kalon.license}</p>
        <h2>Om användningen av AI</h2>
        <p>{kalon.aiDisclosure}</p>
      </section>
    </article>
  );
}
