import type { ImageName } from "./images.generated";
import { promo, services, site } from "./site";

/** Короткие подписи для меню — без длинных заголовков карточек. */
export const serviceNavLabels: Record<(typeof services)[number]["id"], string> = {
  entruempelung: "Entrümpelung",
  umzug: "Umzug & Transport",
  rueckbau: "Rückbau & Reinigung",
  gartenpflege: "Garten & Facility",
};

export type ServicePageContent = {
  slug: (typeof services)[number]["id"];
  path: string;
  /** Title для вкладки / SERP (без «— SAVO», его добавляет template) */
  title: string;
  description: string;
  keywords: string[];
  h1: string;
  lead: string;
  /** 2–3 абзаца под hero */
  intro: string[];
  sections: { heading: string; body: string }[];
  gallery: { image: ImageName; alt: string }[];
  faq: { q: string; a: string }[];
  cta: { title: string; text: string; button: string };
};

export const servicePages: ServicePageContent[] = [
  {
    slug: "entruempelung",
    path: "/leistungen/entruempelung/",
    title: "Entrümpelung & Haushaltsauflösung Berlin",
    description:
      "Entrümpelung und Haushaltsauflösung in Berlin & Brandenburg — Festpreis nach Besichtigung, besenreine Übergabe, kostenlose Möbeldemontage. 30 % Neukunden-Rabatt.",
    keywords: [
      "Entrümpelung Berlin",
      "Haushaltsauflösung Berlin",
      "Wohnungsauflösung Berlin",
      "Keller entrümpeln Berlin",
      "Dachboden entrümpeln",
      "Entrümpelung Brandenburg",
      "Entrümpelung Potsdam",
      "Entrümpelungsfirma Berlin",
    ],
    h1: "Entrümpelung & Haushaltsauflösung in Berlin",
    lead:
      "Volle Keller, Nachlässe, Dachböden oder Gewerberäume — wir räumen, trennen und entsorgen. Am Ende übergeben Sie leere Räume, nicht den Stress.",
    intro: [
      "Die meisten Anfragen kommen kurzfristig: Vermieter braucht die Wohnung zurück, Erben stehen vor einem vollgestellten Haus, die Garage lässt sich seit Jahren nicht mehr öffnen. Wir kommen zur Besichtigung, schätzen Volumen und Zugang und nennen Ihnen danach einen Festpreis — schriftlich, ohne Nachschlag für „Überraschungen“, die man von außen schon sehen konnte.",
      "Was noch brauchbar ist, geht in die Weiterverwertung oder Spende. Der Rest wird sortenrein getrennt und über zugelassene Wege entsorgt. Möbel demontieren wir ohne Aufpreis. Sie müssen weder Container organisieren noch selbst schleppen.",
    ],
    sections: [
      {
        heading: "Was wir entrümpeln",
        body: "Wohnungen und Häuser, Keller, Dachböden, Garagen, Lagerräume und Gewerbeobjekte in Berlin und im Umland. Auch Teilentrümpelungen sind üblich — etwa nur der Keller, während die Wohnung bewohnt bleibt. Bei Haushaltsauflösungen nach einem Todesfall arbeiten wir diskret und mit dem Tempo, das die Situation erlaubt.",
      },
      {
        heading: "Ablauf vor Ort",
        body: "Zuerst klären wir Zugänge, Parken und was bleiben soll. Dann räumen wir Raum für Raum, demontieren schwere Möbel und laden direkt auf. Sperrmüll, Elektrogeräte und Restmüll fahren getrennt. Zum Schluss fegen wir nach — besenrein, damit Makler, Verwaltung oder der nächste Mieter weiterkönnen.",
      },
      {
        heading: "Für Privat, Verwaltung und Gewerbe",
        body: "Privatkunden, Hausverwaltungen, Makler und Nachlasspfleger bekommen denselben Ansprechpartner vom ersten Anruf bis zur Übergabe. Rechnungen stellen wir auf Wunsch auf den Auftraggeber aus. Auf Entsorgungsnachweise warten Sie nicht ewig — wir liefern sie mit, wenn Sie sie brauchen.",
      },
    ],
    gallery: [
      {
        image: "service-entruempelung",
        alt: "Mitarbeiter von SAVO beim Verladen von Big Bags bei einer Entrümpelung",
      },
      {
        image: "entruempelung-2",
        alt: "Karton wird bei der Haushaltsauflösung als zerbrechlich gekennzeichnet",
      },
      {
        image: "entruempelung-3",
        alt: "Gepackte Umzugskartons am Fenster einer Berliner Wohnung",
      },
    ],
    faq: [
      {
        q: "Was kostet eine Entrümpelung in Berlin?",
        a: "Das hängt von Menge, Stockwerk, Aufzug und Art der Entsorgung ab. Der Preisrechner auf der Startseite gibt eine Größenordnung. Den verbindlichen Festpreis bekommen Sie nach der kostenlosen Besichtigung.",
      },
      {
        q: "Wie schnell können Sie kommen?",
        a: "Oft innerhalb weniger Tage. Bei Räumungsfristen oder Übergabeterminen priorisieren wir kurzfristige Einsätze — auch am Wochenende.",
      },
      {
        q: "Nehmen Sie alles mit?",
        a: "Ja, was weg soll. Brauchbares können wir zur Weiterverwertung geben. Sperrmüll, Schrott und Elektrogeräte entsorgen wir fachgerecht. Was ausdrücklich bleiben soll, markieren wir vorher mit Ihnen.",
      },
    ],
    cta: {
      title: "Entrümpelung anfragen",
      text: `${promo.newClientTitle} auf die erste Buchung. Besichtigung kostenlos, Möbeldemontage inklusive.`,
      button: "Kostenloses Angebot",
    },
  },
  {
    slug: "umzug",
    path: "/leistungen/umzug/",
    title: "Umzug & Transport Berlin Brandenburg",
    description:
      "Privat- und Firmenumzüge sowie Transport in Berlin und Brandenburg. Einpacken, sicherer Transport, Möbelmontage — auch kurzfristig. 30 % Neukunden-Rabatt.",
    keywords: [
      "Umzug Berlin",
      "Umzugsunternehmen Berlin",
      "Umzug Brandenburg",
      "Möbeltransport Berlin",
      "Firmenumzug Berlin",
      "Transport Berlin",
      "Umzug Potsdam",
      "Möbelmontage Berlin",
    ],
    h1: "Umzug & Transport in Berlin und Brandenburg",
    lead:
      "Von der Planung bis zum letzten Karton: Wir holen ab, fahren sicher und bauen am Ziel wieder auf — innerhalb der Stadt oder ins Brandenburger Umland.",
    intro: [
      "Ein Umzug scheitert selten am Transporter. Er scheitert an zu knappen Zeitfenstern, falsch eingeschätztem Volumen und Möbeln, die im Treppenhaus stecken bleiben. Deshalb schauen wir uns das Objekt vorher an — vor Ort oder per Video — und planen Team, Fahrzeug und Parken danach.",
      "Privatumzüge, Büroumzüge, einzelne Transporte und Kurierfahrten am selben Tag: alles über einen Ansprechpartner. Die Möbeldemontage vor dem Transport ist bei uns inklusive. Am Zielort montieren wir auf Wunsch wieder auf.",
    ],
    sections: [
      {
        heading: "Privat- und Firmenumzüge",
        body: "Wohnungswechsel in Berlin, Umzug nach Potsdam oder Oranienburg, Büroumzug mit Terminfenster am Wochenende — wir stimmen Anfahrt, Aufzüge und Übergabezeiten mit Hausverwaltung und Empfänger ab. Empfindliche Stücke sichern wir extra.",
      },
      {
        heading: "Transport und Kurier",
        body: "Nicht jeder Auftrag braucht einen ganzen Umzugstag. Einzelne Möbel, Paletten oder Waren fahren wir auch als Direktfahrt. Auf Wunsch mit Versicherung. Den Richtpreis für Lieferungen in und um Berlin können Sie auf der Startseite grob vorrechnen.",
      },
      {
        heading: "Möbel ab- und aufbauen",
        body: "Schränke, Betten, Küchenzeilen: Wir demontieren vor dem Verladen und bauen am Ziel wieder zusammen. Das spart Zeit und vermeidet Schäden durch „mal eben selbst schrauben“. Die Demontage ist ohne Aufpreis.",
      },
    ],
    gallery: [
      {
        image: "service-umzug",
        alt: "SAVO-Team belädt den Transporter bei einem Umzug in Berlin",
      },
      {
        image: "umzug-2",
        alt: "Kartons werden beim Umzug in den Wagen geladen",
      },
      {
        image: "umzug-3",
        alt: "Umzugskartons im Transporter — Blick aus dem Laderaum zur Haustür",
      },
    ],
    faq: [
      {
        q: "Können Sie auch kurzfristig umziehen?",
        a: "Ja, wenn Fahrzeug und Team frei sind. Schreiben oder rufen Sie uns an — wir sagen Ihnen noch am selben Tag, ob der Wunschtermin hält.",
      },
      {
        q: "Packen Sie auch ein?",
        a: "Auf Wunsch ja. Viele Kunden packen Kleinzeug selbst und lassen uns die schweren Möbel. Beides ist möglich — wir klären das in der Besichtigung.",
      },
      {
        q: "Fahren Sie auch nach Brandenburg?",
        a: "Ja. Berlin und angrenzendes Brandenburg gehören zum Standardgebiet — unter anderem Potsdam, Bernau, Falkensee, Oranienburg und Königs Wusterhausen.",
      },
    ],
    cta: {
      title: "Umzug anfragen",
      text: "Unverbindliche Anfrage, Rückmeldung innerhalb von 60 Minuten. Neukunden erhalten 30 % auf die erste Leistung.",
      button: "Termin besprechen",
    },
  },
  {
    slug: "rueckbau",
    path: "/leistungen/rueckbau/",
    title: "Rückbau, Entkernung & Endreinigung Berlin",
    description:
      "Rückbau, Entkernung und Endreinigung in Berlin & Brandenburg — staubarm, mit Entsorgung und bezugsfertiger Übergabe. Festpreis nach Besichtigung.",
    keywords: [
      "Rückbau Berlin",
      "Entkernung Berlin",
      "Abbruch Berlin",
      "Endreinigung Berlin",
      "Bauendreinigung Berlin",
      "Entkernung Wohnung Berlin",
      "Leichter Abbruch Berlin",
    ],
    h1: "Rückbau, Entkernung & Reinigung in Berlin",
    lead:
      "Einbauten raus, Beläge runter, Schutt weg, sauber übergeben — damit Sanierung oder Neuvermietung ohne Umweg weitergehen kann.",
    intro: [
      "Vor dem Ausbau oder der Übergabe muss oft erst Platz geschaffen werden: Küche und Einbauten raus, Bodenbeläge runter, nicht tragende Wände öffnen. Wir arbeiten nach Plan, schützen Treppenhaus und Nachbarschaft und fahren den Abbruch sortiert ab.",
      "Danach bleibt keine Baustelle liegen. Die Endreinigung — grob und fein — gehört dazu, wenn Sie das Objekt bezugsfertig oder weiterbaufähig brauchen. Staub und Reste entsorgen wir mit, statt sie im Keller zu stapeln.",
    ],
    sections: [
      {
        heading: "Entkernung und leichter Abbruch",
        body: "Nicht tragende Trennwände, Trockenbau, Fliesen, Laminat, alte Küchen und Einbauten: Wir demontieren kontrolliert und staubarm, soweit es die Substanz zulässt. Statik und Leitungstrassen bleiben unangetastet, wenn Sie das so vorgeben — oder wir arbeiten nach Vorgabe Ihres Architekten.",
      },
      {
        heading: "Endreinigung nach dem Rückbau",
        body: "Grobreinigung der Baustelle, danach Feinreinigung von Böden, Fensterbänken und Nasszellen. Für Wohnungsübergaben bringen wir die Flächen auf einen Zustand, den Verwalter und Nachmieter abnehmen können. Für Sanierer hinterlassen wir eine freie, begehbare Fläche.",
      },
      {
        heading: "Entsorgung inklusive Planung",
        body: "Bauschutt, Holz, Metall und Restmüll trennen wir vor Ort und fahren über zugelassene Wege ab. Container organisieren wir, wenn die Menge das verlangt. Sie bekommen auf Wunsch den Nachweis — ohne dass Sie selbst auf dem Wertstoffhof anstehen.",
      },
    ],
    gallery: [
      {
        image: "service-rueckbau",
        alt: "Entkernung einer Altbauwohnung mit Abstützung und Schutt",
      },
      {
        image: "rueckbau-2",
        alt: "Handwerker bei Innenarbeiten und Spachtelarbeiten nach dem Rückbau",
      },
      {
        image: "rueckbau-3",
        alt: "Endreinigung — professionelle Glasreinigung nach dem Ausbau",
      },
    ],
    faq: [
      {
        q: "Machen Sie auch tragende Wände?",
        a: "Nein. Wir übernehmen leichte Abbruch- und Entkernungsarbeiten. Eingriffe in die Statik gehören in die Hand eines Statikers und spezialisierter Abbruchfirmen.",
      },
      {
        q: "Ist die Endreinigung immer dabei?",
        a: "Wenn Sie sie beauftragen — ja, als Teil des Pakets oder separat. Viele Auftraggeber kombinieren Rückbau und Reinigung, damit nur ein Team durchs Haus geht.",
      },
      {
        q: "Wie staubig wird es?",
        a: "Wir arbeiten so staubarm wie möglich: Absaugen, Abdecken, geschlossene Abfuhr. Komplett staubfrei ist ein Rückbau selten — aber Treppenhaus und Nachbarwohnungen schützen wir gezielt.",
      },
    ],
    cta: {
      title: "Rückbau anfragen",
      text: "Kostenlose Besichtigung, klarer Festpreis, Entsorgung und Reinigung aus einer Hand.",
      button: "Objekt besprechen",
    },
  },
  {
    slug: "gartenpflege",
    path: "/leistungen/gartenpflege/",
    title: "Gartenarbeit & Facility Management Berlin",
    description:
      "Gartenarbeit und Facility Management in Berlin & Brandenburg — Heckenschnitt, Rasen, Beete, Objektpflege. Einmalig oder regelmäßig nach Absprache.",
    keywords: [
      "Gartenarbeit Berlin",
      "Gartenpflege Berlin",
      "Heckenschnitt Berlin",
      "Facility Management Berlin",
      "Grünflächenpflege Berlin",
      "Gartenpflege Brandenburg",
      "Objektbetreuung Berlin",
    ],
    h1: "Gartenarbeit & Facility Management in Berlin",
    lead:
      "Hecke, Rasen, verwilderte Beete oder laufende Objektpflege — wir halten Grünflächen und Außenanlagen in Ordnung, einmalig oder im Rhythmus, der zu Ihrem Objekt passt.",
    intro: [
      "Vor einer Wohnungsübergabe zählt der Garten mit. Eine ausgewachsene Hecke oder ein Beet voller Wildwuchs verzögert die Abnahme genauso wie ein voller Keller. Wir bringen die Flächen vorher in Form und nehmen den Grünschnitt gleich mit.",
      "Für Wohnanlagen und Gewerbe übernehmen wir auch wiederkehrende Pflege: Rasen, Schnitt, Laub, einfache Außenanlagen. Facility-Aufgaben stimmen wir auf Ihren Bedarf ab — ohne starres Paket, das Sie nicht brauchen.",
    ],
    sections: [
      {
        heading: "Gartenarbeit vor Ort",
        body: "Rasen mähen und Kanten setzen, Hecken und Sträucher schneiden, Beete roden, Wildwuchs entfernen, Laub und Schnittgut abfahren. Einmalige Einsätze vor dem Verkauf oder der Übergabe sind genauso üblich wie eine feste Saisonpflege.",
      },
      {
        heading: "Facility Management im Kleinen",
        body: "Objektbetreuung heißt bei uns: verlässliche Ansprechperson, klare Termine, dokumentierte Arbeit. Außenanlagen, einfache Pflegegänge, Koordination mit Entrümpelung oder Reinigung, wenn ein Objekt leergezogen wird. Umfang und Intervall legen wir mit Ihnen fest.",
      },
      {
        heading: "Grünschnitt fährt mit",
        body: "Was anfällt, bleibt nicht auf Ihrem Grundstück liegen. Rasenschnitt, Heckenschnitt und gerodeter Bewuchs werden mitgenommen und fachgerecht entsorgt. Sie brauchen weder Anhänger noch Zwischenlager im Hof.",
      },
    ],
    gallery: [
      {
        image: "service-gartenpflege",
        alt: "Gartenpfleger schneidet eine Hecke mit der Heckenschere",
      },
      {
        image: "gartenpflege-2",
        alt: "Pflanzarbeiten und Beetpflege in einem Berliner Garten",
      },
      {
        image: "gartenpflege-3",
        alt: "Gartenwerkzeug und Erde bei der Beetpflege",
      },
    ],
    faq: [
      {
        q: "Nur einmalig oder auch regelmäßig?",
        a: "Beides. Viele Kunden buchen einen einmaligen Einsatz vor der Übergabe. Andere wollen eine laufende Pflege in der Saison — wir rechnen beides transparent.",
      },
      {
        q: "Entsorgen Sie den Grünschnitt?",
        a: "Ja. Schnittgut und Gartenabfall nehmen wir mit. Auf Wunsch auch Wurzeln und gerodeten Bewuchs.",
      },
      {
        q: "Kombinieren Sie Garten und Entrümpelung?",
        a: "Ja. Wenn Wohnung und Garten zusammen übergeben werden sollen, planen wir einen gemeinsamen Termin — ein Team, eine Absprache.",
      },
    ],
    cta: {
      title: "Gartenpflege anfragen",
      text: "Kurz beschreiben, was anliegt — Heckenschnitt, Übergabe oder laufende Pflege. Wir melden uns innerhalb von 60 Minuten.",
      button: "Jetzt anfragen",
    },
  },
];

export function getServicePage(slug: string): ServicePageContent | undefined {
  return servicePages.find((page) => page.slug === slug);
}

export function getServiceCard(slug: string) {
  return services.find((service) => service.id === slug);
}

export function servicePageUrl(slug: string) {
  return `${site.url}/leistungen/${slug}/`;
}
