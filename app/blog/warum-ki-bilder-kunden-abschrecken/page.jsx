import BlogDetails from "@/components/BlogDetails/BlogDetails";
import Footer from "@/components/Footer/Footer";
import Navigation from "@/components/Navigation/Navigation";

const slug = "warum-ki-bilder-kunden-abschrecken";

export const metadata = {
  title: "Warum KI-Bilder Kunden eher abschrecken – und was wir bieten",
  description:
    "KI-Bilder sind schnell gemacht, wirken aber oft austauschbar und unecht. Warum echte Fotos und Videos mehr Vertrauen schaffen – und wie Revice Media dir dabei hilft.",
  alternates: { canonical: `/blog/${slug}` },
};

export default function BlogSeite() {
  const data = {
    headline: "Warum KI-Bilder Kunden eher abschrecken – und was wir bieten",
    date: "5. Dezember 2026",
    author: {
      name: "Fabian Hanso",
      role: "Gründer von Revice Media",
      image: "/Fabian_Profil.jpg",
    },
    content: [
      {
        headline: "",
        p: [
          {
            key: 1,
            content:
              "Ein paar Worte eintippen, kurz warten und schon ist das perfekte Teamfoto, Produktbild oder Werbemotiv fertig. KI-Bildgeneratoren machen genau das möglich, und viele Unternehmen nutzen sie inzwischen für Webseite, Flyer und Social Media. Das spart auf den ersten Blick Zeit und Geld. Auf den zweiten Blick kostet es oft etwas viel Wertvolleres: das Vertrauen deiner Kunden.",
          },
          {
            key: 2,
            content:
              "In diesem Beitrag zeigen wir dir, warum KI-Bilder häufig eher abschrecken als überzeugen, wann sie trotzdem sinnvoll sein können und was wir dir stattdessen bieten.",
          },
        ],
      },
      {
        headline: "Menschen erkennen KI-Bilder schneller, als du denkst",
        p: [
          {
            key: 1,
            content:
              "Zu glatte Haut, perfektes Licht, merkwürdige Hände, Schriftzüge, die keinen Sinn ergeben, und Hintergründe, die irgendwie nicht ganz stimmen: Viele haben inzwischen ein gutes Gespür dafür, wenn ein Bild aus der KI kommt. Selbst wenn man es nicht genau benennen kann, bleibt das Gefühl, dass etwas nicht echt ist.",
          },
          {
            key: 2,
            content:
              "Hinzu kommt, dass Plattformen wie Instagram und Facebook KI-generierte Inhalte zunehmend als solche kennzeichnen. Spätestens dann ist klar: Das gezeigte Team, das Produkt oder die Situation gibt es so gar nicht.",
          },
        ],
      },
      {
        headline: "Warum unechte Bilder Vertrauen kosten",
        p: [
          {
            key: 1,
            content:
              "Wer deine Webseite besucht oder dir auf Social Media folgt, möchte wissen, mit wem er es zu tun hat. Wie sieht dein Team aus? Wie sieht dein Laden, deine Werkstatt oder deine Praxis wirklich aus? Wie sieht das Produkt aus, das bei mir zu Hause ankommt? Ein KI-Bild beantwortet keine dieser Fragen. Es zeigt nur, wie es aussehen könnte.",
          },
          {
            key: 2,
            content:
              "Gerade bei Dienstleistern aus der Region ist das entscheidend. Kunden kaufen bei Menschen, denen sie vertrauen. Wenn schon die Bilder nicht echt sind, stellt sich schnell die Frage, was sonst noch geschönt ist. Ein einziges offensichtliches KI-Bild kann so den Eindruck einer sonst guten Webseite deutlich schwächen.",
          },
          {
            key: 3,
            content:
              "Und noch etwas: KI-Bilder sehen sich untereinander sehr ähnlich. Der gleiche Stil, die gleichen Gesichter, das gleiche Licht. Damit gehst du in der Masse unter, statt dich von deiner Konkurrenz abzuheben.",
          },
        ],
      },
      {
        headline: "Ist KI also grundsätzlich schlecht?",
        p: [
          {
            key: 1,
            content:
              "Nein. KI kann ein hilfreiches Werkzeug sein, zum Beispiel für erste Ideen, Moodboards oder Entwürfe, die später ohnehin noch umgesetzt werden. Problematisch wird es dann, wenn KI-Bilder echte Menschen, echte Orte oder echte Produkte ersetzen sollen. Denn genau dort erwarten deine Kunden Ehrlichkeit.",
          },
          {
            key: 2,
            content:
              "Unsere Faustregel: Überall dort, wo du zeigst, wer du bist und was du anbietest, gehören echte Bilder hin.",
          },
        ],
      },
      {
        headline: "Was wir dir stattdessen bieten",
        p: [
          {
            key: 1,
            content:
              "Bei Revice Media sind Fotografie und Videografie im eigenen Team. Wir kommen zu dir und halten fest, was dein Unternehmen ausmacht: dein Team, deine Räume, deine Produkte und die Momente, die man nicht inszenieren kann. Ob Mitarbeiterfotos, Produktbilder für deinen Onlineshop, Eventbegleitung, Sportfotografie oder ein Imagefilm, du bekommst Bilder, die zu dir gehören und die es so kein zweites Mal gibt.",
          },
          {
            key: 2,
            content:
              "Weil Foto, Video, Grafik, Social Media und Webentwicklung bei uns aus einer Hand kommen, landen deine Bilder direkt dort, wo sie wirken sollen: auf deiner Webseite, in deinem Shop und auf deinen Kanälen. Einheitlich im Look und ohne lange Abstimmungen zwischen verschiedenen Dienstleistern.",
          },
          {
            key: 3,
            content:
              "Und das geht schneller, als viele denken. Die ersten bearbeiteten Bilder bekommst du in der Regel schon am Tag nach dem Shooting, je nach Absprache sogar am selben Tag.",
          },
        ],
      },
    ],
    coverImage: "/Fotografie/8.jpg",
    categories: ["Fotografie", "KI", "Marketing"],
    cta: { title: "Du willst echte Bilder statt KI?" },
    blogfaq: {
      headline: "5 Gründe für echte Bilder",
      display: true,
      data: [
        {
          headline: "Vertrauen",
          text: "Echte Fotos zeigen, wer hinter deinem Unternehmen steht. Das schafft Nähe und senkt die Hemmschwelle, Kontakt aufzunehmen.",
        },
        {
          headline: "Wiedererkennung",
          text: "Deine Räume, dein Team und deine Produkte gibt es nur einmal. Damit hebst du dich klar von der Konkurrenz ab.",
        },
        {
          headline: "Ehrlichkeit",
          text: "Kunden sehen, was sie wirklich erwartet. Keine Enttäuschung, wenn das Produkt ankommt oder sie zum ersten Mal vor deiner Tür stehen.",
        },
        {
          headline: "Kein KI-Hinweis",
          text: "Echte Aufnahmen musst du nicht als KI-Inhalt kennzeichnen, und niemand fragt sich, ob das Gezeigte überhaupt existiert.",
        },
        {
          headline: "Alles aus einer Hand",
          text: "Wir fotografieren, filmen und bauen die Bilder direkt in deine Webseite, deinen Shop und deine Social-Media-Kanäle ein.",
        },
      ],
    },
  };

  // Strukturierte Daten für Google (Artikel)
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: data.headline,
    datePublished: "2026-12-05",
    image: `https://www.revice-media.com${data.coverImage}`,
    author: { "@type": "Person", name: data.author.name },
    publisher: { "@type": "Organization", name: "Revice Media" },
    mainEntityOfPage: `https://www.revice-media.com/blog/${slug}`,
  };

  return (
    <main>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <Navigation />
      <BlogDetails data={data} />
      <Footer />
    </main>
  );
}
