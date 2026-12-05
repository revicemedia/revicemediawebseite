// Alle Blogbeiträge – werden nach Datum sortiert (neueste zuerst).
// Neuen Beitrag: Seite unter app/blog/<slug>/page.jsx anlegen und hier eintragen.
const allPosts = [
  {
    slug: "warum-ki-bilder-kunden-abschrecken",
    title: "Warum KI-Bilder Kunden eher abschrecken – und was wir bieten",
    description:
      "KI-Bilder sind schnell gemacht, wirken aber oft austauschbar und unecht. Warum echte Fotos und Videos mehr Vertrauen schaffen – und wie wir dir dabei helfen.",
    imageUrl: "/Fotografie/8.jpg",
    category: "Fotografie",
    date: "5. Dezember 2026",
    datetime: "2026-12-05",
  },
  {
    slug: "warum-sind-webseiten-so-wichtig",
    title: "Warum ist eine Webseite auch heute noch so wichtig?",
    description:
      "Auch zu Zeiten von Instagram, TikTok und Co. spielen Webseiten im professionellen Umfeld eine entscheidende Rolle. Potenzielle Kunden bekommen schnell einen Überblick über Produkte und Dienstleistungen.",
    imageUrl: "/BlogPost1.jpg",
    category: "Webentwicklung",
    date: "26. September 2023",
    datetime: "2023-09-26",
  },
];

export const posts = [...allPosts]
  .map((p) => ({ ...p, href: `/blog/${p.slug}` }))
  .sort((a, b) => b.datetime.localeCompare(a.datetime));
