export const studio = {
  name: "Dewpicked",
  tagline: "Independent roleplaying experiences.",
  description: "Dewpicked is an independent creative studio exploring storytelling, mystery and immersive tabletop roleplaying experiences.",
  approach: "The projects are developed out of a passion for collaborative storytelling, atmosphere and the unexpected directions a story can take when shared around a table.",
  image: "/images/studio.webp",
  url: "https://dewpicked.se",
};

export const projects = [
  {
    slug: "der-verein",
    title: "Der Verein",
    tagline: "Some truths were never meant to be discovered.",
    category: "Historical mystery · Occult investigation · Gothic horror",
    description: "Central Europe, 1888. A discreet society investigates phenomena that defy rational explanation. Somewhere between science, superstition and the supernatural, its members uncover secrets that challenge their understanding of the world.",
    introduction: "Der Verein is a tabletop roleplaying adventure of historical mystery, occult investigation and gothic horror. Set in the gaslit streets and academic institutions of late nineteenth-century Central Europe, it asks what happens when careful inquiry leads to discoveries that reason alone cannot explain.",
    background: "Central Europe, 1888. A discreet society investigates phenomena that defy rational explanation. Its members follow leads where scientific inquiry, old superstitions and the supernatural meet, uncovering secrets that call their understanding of the world into question.",
    image: "/images/verein.webp",
    alt: "Gas lamps light a foggy, cobbled street between nineteenth-century buildings.",
  },
  {
    slug: "horrorlogica",
    title: "Horrorlogica",
    tagline: "When logic is no longer enough.",
    category: "Horror roleplaying · In development",
    description: "An isolated German village, the late 1880s. The watchmaker is dead, and the old clock tower has begun to strike out of time.",
    introduction: "A letter from watchmaker Ottomar Genta brings you to a remote German village in the late 1880s. By the time you arrive, he is dead. He leaves behind a workshop full of tools and notes, an ancient clock tower that no longer strikes the right hour, and one last warning: never let it strike thirteen. In this tabletop horror mystery, every lead you follow costs time.",
    image: "/images/horrorlogica-watchmakers-workshop.webp",
    alt: "An open watch and tools on a workbench overlooking a German village and its stone clock tower.",
  },
] as const;

export type Project = (typeof projects)[number];
