export const studio = {
  name: "Dewpicked",
  tagline: "Oberoende rollspelsupplevelser.",
  description: "Dewpicked är en oberoende kreativ studio som utforskar berättande, mysterier och stämningsfulla bordsrollspel.",
  approach: "Projekten växer fram ur en förkärlek för gemensamt berättande, stämning och de oväntade vändningar som uppstår när en berättelse tar form runt spelbordet.",
  image: "/images/studio.webp",
  url: "https://dewpicked.se",
};

export const projects = [
  {
    slug: "der-verein",
    title: "Der Verein",
    tagline: "Vissa sanningar var aldrig avsedda att komma fram.",
    category: "Historiska mysterier · Ockulta undersökningar · Gotisk skräck",
    description: "Centraleuropa, 1888. Ett diskret sällskap undersöker fenomen som trotsar rationella förklaringar. I gränslandet mellan vetenskap, vidskepelse och det övernaturliga avslöjar medlemmarna hemligheter som utmanar deras världsbild.",
    introduction: "Der Verein är ett bordsrollspel om historiska mysterier, ockulta undersökningar och gotisk skräck. På gasupplysta gator och vid akademiska institutioner i det sena 1800-talets Centraleuropa leder noggranna undersökningar till upptäckter som förnuftet ensamt inte kan förklara.",
    background: "Centraleuropa, 1888. Ett diskret sällskap undersöker fenomen som trotsar rationella förklaringar. Medlemmarna följer spår där vetenskap, gammal vidskepelse och det övernaturliga möts och avslöjar hemligheter som får dem att ompröva sin världsbild.",
    image: "/images/verein.webp",
    alt: "Gaslyktor lyser upp en dimmig kullerstensgata mellan 1800-talshus.",
  },
  {
    slug: "horrorlogica",
    title: "Horrorlogica",
    tagline: "När logiken inte längre räcker till.",
    category: "Skräckrollspel · Under utveckling",
    description: "En avlägsen tysk by i slutet av 1880-talet. Urmakaren är död och det gamla klocktornet har börjat slå vid fel tidpunkter.",
    introduction: "Ett brev från urmakaren Ottomar Genta för er till en avlägsen tysk by i slutet av 1880-talet. När ni kommer fram är han död. Han lämnar efter sig en verkstad full av verktyg och anteckningar, ett uråldrigt klocktorn som inte längre slår vid rätt tid och en sista varning: låt klockan aldrig slå tretton. I det här skräckmysteriet kostar varje spår ni följer tid.",
    image: "/images/horrorlogica-watchmakers-workshop.webp",
    alt: "Ett öppnat fickur och verktyg på en arbetsbänk med utsikt över en tysk by och dess klocktorn i sten.",
  },
] as const;

export type Project = (typeof projects)[number];
