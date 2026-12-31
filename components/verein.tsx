import Image from "next/image";
import "./verein.css";

export function Verein() {
  return (
    <article className="verein">
      <section className="verein-hero" aria-labelledby="title">
        <div className="verein-hero-content wrap">
          <p className="label place">Prag, 1888</p>
          <h1 id="title">Der Verein</h1>
          <p className="motto">Det oförklarliga ska undersökas.<br />Ingenting tas för givet.</p>
          <a className="enter" href="#society">Stig in i sällskapet</a>
        </div>
      </section>
      <section className="society" id="society" aria-labelledby="society-title">
        <div className="wrap society-grid">
          <div>
            <p className="label">Sällskapet</p>
            <h2 id="society-title">Mässingsskylten</h2>
            <p className="intro">Vid ingången till ett elegant stadshus på en stillsam gata i Prag hänger en mässingsskylt med texten</p>
            <div className="plaque">
              <span lang="de">Verein zum Studium<br />okkulter Phänomene</span>
              <small>Sällskapet för studiet av ockulta fenomen</small>
            </div>
          </div>
          <div className="history">
            <p className="drop">Decennier tidigare grundades sällskapet av en förmögen böhmisk lärd, känd som <strong>professorn</strong>. Hans studier av folktro, religiösa traditioner och oförklarliga historiska händelser förde honom i kontakt med fenomen som utmanade hans vetenskapliga världsbild.</p>
            <p>Han samlade böcker, manuskript, vittnesmål och märkliga föremål. Framför allt sökte han upp människor vars kunskaper och erfarenheter kunde hjälpa honom att förstå det oförklarliga.</p>
            <p>Bland dem fanns en ung läkare, <strong>doktor Leopold Hartmann</strong>. Med sin skärpa, metodiska läggning och skepsis vann han professorns förtroende. När professorn dog testamenterade han stadshuset, samlingarna och en betydande förmögenhet till Hartmann så att sällskapets arbete kunde fortsätta.</p>
          </div>
        </div>
      </section>
      <section className="archive" aria-labelledby="archive-title">
        <div className="wrap archive-grid">
          <figure><Image src="/images/der-verein/correspondence.jpg" alt="Handskrivna brev och ett albuminfotografi på ett valnötsskrivbord, bredvid ett förseglat kuvert" loading="lazy" width={1536} height={1024} sizes="(max-width: 46rem) 100vw, 50vw" /></figure>
          <div>
            <p className="label">Brevväxlingen</p>
            <h2 id="archive-title">Brev till Prag</h2>
            <p>Hartmann är nu sjuttiofyra år och förvaltar ett omfattande arkiv, ett privat bibliotek, ett laboratorium och en växande samling ovanliga föremål. Från hela Centraleuropa kommer brev om märkliga dödsfall, misstänkta hemsökelser, oroande fynd och händelser som trotsar gängse förklaringar.</p>
            <p className="refrain">Det mesta går att förklara.<br /><em>En del förblir oförklarat.</em></p>
          </div>
        </div>
      </section>
      <section className="invitation" aria-labelledby="invitation-title">
        <div className="narrow">
          <div className="ornament" aria-hidden="true">◆</div>
          <h2 id="invitation-title">Ni är några av dem.</h2>
          <p>När ett fall förtjänar en närmare granskning vänder sig Hartmann till en liten krets förtrogna. Där finns läkare, journalister, lärda, präster och människor vars erfarenheter har fört dem bortom gränserna för vedertagen kunskap.</p>
          <p>De förenas av sin beslutsamhet att ta reda på sanningen.</p>
        </div>
      </section>
      <section className="game" id="game" aria-labelledby="game-title">
        <div className="wrap game-grid">
          <div><h2 id="game-title">Om spelet</h2><p className="label status">Under utveckling och speltest</p></div>
          <div><p>Der Verein är ett undersökande bordsrollspel som utspelar sig i det sena 1800-talets Centraleuropa. Spelet förenar historisk realism, brottsmysterier, folktro och lågmäld övernaturlig skräck.</p>
          <p>Spelet bygger på en anpassad version av Year Zero Engine och lägger tonvikten på undersökningar, slutledning, rollpersonernas kompletterande kunskaper och gemensamt berättande.</p></div>
        </div>
      </section>
      <footer><p>Någonstans i Centraleuropa är ännu ett brev redan på väg till Prag.</p></footer>
    </article>
  );
}
