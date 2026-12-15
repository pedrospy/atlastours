import type { Dictionary } from "../types";

export const de: Dictionary = {
  locale: "de",
  meta: {
    title: "Flughafentransfers & Touren | Red Nomad",
    description:
      "Flughafentransfers, Tagesausflüge und private Touren in Marokko. Moderne Fahrzeuge, lokale Fahrer, maßgeschneiderte Reisen von Marrakesch bis in die Sahara.",
    keywords: [
      "Marokko",
      "Marrakesch Transfer",
      "Marokko Touren",
      "Touristentransport",
      "Marrakesch",
      "Tagesausflüge",
    ],
    ogTitle: "Red Nomad — Flughafentransfers, Tagesausflüge und private Touren in Marokko",
    ogDescription:
      "Flughafentransfers, Ausflüge und private Touren in Marokko mit lokalen Fahrern.",
  },
  site: {
    tagline: "Flughafentransfers · Tagesausflüge · Private Touren in Marokko",
    logoSubtitle: "Tourismus · Transport",
    address: "Marrakesch, Marokko",
  },
  nav: {
    destinations: { label: "Reiseziele", href: "#destinations" },
    excursions: { label: "Tagesausflüge", href: "/excursions" },
    circuits: { label: "Rundreisen", href: "/circuits" },
    activities: { label: "Aktivitäten", href: "#activites" },
    transfers: { label: "Transfers", href: "#transferts" },
    discover: { label: "Entdecken", href: "#pourquoi" },
  },
  common: {
    contact: "Kontakt",
    contactUs: "Kontaktieren Sie uns",
    login: "Anmelden",
    from: "Ab",
    perPerson: "/Person",
    perTrip: "/Fahrt",
    menu: "Menü",
    discover: "Entdecken",
    whatsapp: "Red Nomad",
    whatsappAria: "Red Nomad über WhatsApp kontaktieren",
    whatsappMessage: "Hallo Red Nomad, ",
    excursionsCount: "Ausflüge",
    close: "Schließen",
  },
  hero: {
    imageAlt: "Sahara-Dünen bei Sonnenuntergang",
    badge: "Premium-Abenteuer in Marokko",
    title: "Marokko abseits",
    titleHighlight: "der ausgetretenen Pfade",
    description:
      "Exklusive Wüstencamps, Berber-Treks, vergessene Täler. Maßgeschneiderte Abenteuer von lokalen Guides, die das echte Marokko kennen.",
    googleRating: "/5 auf Google",
    travelers: "Abenteurer",
    responseTime: "Antwort innerhalb von",
    ctaCustomize: "Abenteuer gestalten",
    scrollHint: "Entdecken",
  },
  trustBar: {
    securePayment: "Sichere Zahlung",
    rated: "Bewertet mit 4,9/5",
    confirmation: "Bestätigung innerhalb von 2 Stunden",
    documents: "Unterlagen innerhalb von 24 Std.",
  },
  transfers: {
    eyebrow: "Touristentransport",
    title: "Private Transfers & Chauffeur",
    description:
      "Moderne klimatisierte Fahrzeuge mit französischsprachigen lokalen Fahrern. Flughafen-Abholung, Stadttransfers und Fernfahrten in ganz Marokko.",
    viewAll: "Angebot anfordern",
    cta: "Transfer buchen",
    galleryTitle: "Unsere Flotte & Routen in Marokko",
    fleetTitle: "Touristische Flotte",
    fleet: {
      sedan: { name: "Komfort-Limousine", detail: "Flughafen & Stadt" },
      van: { name: "Premium-Van", detail: "Familien & Ausflüge" },
      suv: { name: "4×4 SUV", detail: "Wüste & Atlas" },
      minibus: { name: "Minibus", detail: "Gruppen & Events" },
    },
    fleetFeatures: ["Klimatisiert", "FR/EN Fahrer", "Kindersitze", "Versicherung inkl."],
    items: {
      airport: {
        title: "Flughafentransfer Marrakesch",
        badge: "Persönliche Abholung",
        description:
          "Abholung am Flughafen Menara, Namensschild, Flugverfolgung, Kindersitze auf Anfrage.",
      },
      city: {
        title: "Privater Stadttransfer",
        badge: "Riad & Hotel",
        description:
          "Fahrten in Marrakesch: Medina, Hotels, Bahnhof, Restaurants. Privatfahrzeug mit Chauffeur stunden- oder tageweise.",
      },
      intercity: {
        title: "Stadtübergreifende Fahrten",
        badge: "Langstrecke",
        description:
          "Marrakesch ↔ Casablanca, Fès, Essaouira, Agadir, Ouarzazate. Komfort, Kaffeepausen, flexible Route.",
      },
      group: {
        title: "Van & Minibus für Gruppen",
        badge: "Familien & Gruppen",
        description:
          "7-Sitzer-Minivan oder Minibus für Familien, Seminare und Gruppen. Ideal für private Touren und Ausflüge.",
      },
    },
    gallery: {
      "van-desert": "Luxus-Van in der Wüste",
      "vans-tunnel": "Minibus auf Bergstraßen",
      "suv-kasbah": "4×4 SUV vor einer Kasbah",
      "atlas-highway": "Atlas-Straße aus dem Fahrzeug",
      "mountain-pass": "Kurvenreiche Straße im Hohen Atlas",
      "dades-gorges": "Dades-Schlucht mit Minibus",
      ouzoud: "Ausflug zu den Ouzoud-Wasserfällen",
      ourika: "Ourika-Tal & Wasserfälle Tagesausflug",
      essaouira: "Transfer nach Essaouira",
      volubilis: "Volubilis-Tour",
      "desert-oasis": "Sahara-Oase",
      "fes-tannery": "Transfer nach Fès",
      sunset: "Sonnenuntergang in Marokko",
    },
  },
  circuits: {
    eyebrow: "Mehrtägige Rundreisen",
    title: "Unsere maßgeschneiderten Touren",
    description:
      "Von einem 3-tägigen Wüstentrip bis zur Marrakesch–Chefchaouen-Städtetour. Individuelle Reisen, kleine Gruppen, französischsprachiger Berber-Guide.",
    viewAll: "Alle Rundreisen",
    resultsCount: "{count} Ergebnisse",
    filters: {
      title: "Filter",
      category: "Kategorie",
      destination: "Ziel",
      departure: "Abfahrt",
      difficulty: "Schwierigkeit",
      duration: "Max. Dauer",
      budget: "Max. Budget",
      all: "Alle",
      reset: "Zurücksetzen",
      days: "Tage",
    },
    categories: {
      desert: "Wüste",
      culture: "Kultur & Städte",
      coast: "Küste",
      adventure: "Abenteuer & Atlas",
    },
    difficulties: {
      easy: "Leicht",
      moderate: "Mittel",
    },
    destinations: {
      merzouga: "Merzouga & Sahara",
      chefchaouen: "Chefchaouen & Norden",
      imperial: "Kaiserstädte",
      essaouira: "Essaouira & Südküste",
      atlas: "Atlas & Megdaz",
    },
    departures: {
      marrakech: "Marrakesch",
      casablanca: "Casablanca",
    },
    items: {
      "circuit-sahara-atlas-3j": {
        title: "3-Tage-Tour Marrakesch, Sahara & Atlas",
        badge: "Bestseller",
        duration: "3 Tage",
        description:
          "Das Wesentliche in 3 Tagen: Hoher Atlas, Aït Benhaddou, Merzouga-Dünen, Luxus-Camp-Nacht und Rückkehr nach Marrakesch.",
      },
      "sahara-dades-4j": {
        title: "Sahara, Dadès-Schluchten & Merzouga — 4 Tage",
        badge: "Wüste & Schluchten",
        duration: "4 Tage",
        description:
          "Aït Benhaddou, Dadès- und Todra-Schluchten, Erg Chebbi in Merzouga, Drâa-Tal und Fint-Oase — der große Süden in 4 Tagen.",
      },
      "grand-tour-3j": {
        title: "Marrakesch — Chefchaouen 3 Tage",
        badge: "Kaiserstädte",
        duration: "3 Tage",
        description:
          "3-Tage-Tour von Marrakesch nach Chefchaouen: Casablanca, Rabat, Fès die traditionellste Stadt und die engen Gassen der blauen Stadt.",
      },
      "imperial-cities-8j": {
        title: "Kaiserstädte Marokko 8 Tage — Fès, Meknès, Marrakesch",
        badge: "Best-seller",
        duration: "8 Tage",
        description:
          "Casablanca, Rabat, Volubilis, Meknès, UNESCO-Fès und blaues Chefchaouen — die große Rundreise durch Marokkos Kaiserstädte.",
      },
      "southern-coast-8j": {
        title: "Taroudante & Essaouira — 8 Tage Süden Marokkos & Atlantikküste",
        badge: "Abseits der Pfade",
        duration: "8 Tage",
        description:
          "Souss, Anti-Atlas und Atlantikküste: Taroudante, Tafraoute, Taghazout und Essaouira — abseits der ausgetretenen Pfade.",
      },
      "megdaz-3j": {
        title: "Megdaz-Tal",
        badge: "Authentisch",
        duration: "3 Tage",
        description:
          "Authentischer Atlas: Trek in einem unberührten Berberdorf, Übernachtung bei Einheimischen, Spaziergänge durch landwirtschaftliche Terrassen.",
      },
    },
  },
  excursions: {
    eyebrow: "Tagesausflüge",
    title: "Top-Tagesausflüge ab Marrakesch",
    description:
      "Die Routen, die unsere Reisenden immer wieder wählen — ein Tag, ein lokaler Guide, Ihr privates Fahrzeug.",
    viewAll: "Alle Tagesausflüge",
    viewDetails: "Details ansehen",
    resultsCount: "{count} Ergebnisse",
    departure: "Marrakesch",
    filters: {
      title: "Filter",
      category: "Kategorie",
      destination: "Ziel",
      difficulty: "Schwierigkeit",
      duration: "Dauer",
      budget: "Max. Budget",
      all: "Alle",
      reset: "Zurücksetzen",
    },
    categories: {
      nature: "Natur",
      culture: "Kultur",
      coast: "Küste",
      adventure: "Abenteuer",
    },
    difficulties: {
      easy: "Leicht",
      moderate: "Mittel",
    },
    destinations: {
      atlas: "Atlas & Ourika",
      agafay: "Agafay-Wüste",
      ouzoud: "Ouzoud",
      essaouira: "Essaouira",
      ouarzazate: "Ouarzazate & Aït Benhaddou",
      casablanca: "Casablanca",
      agadir: "Agadir & Taghazout",
    },
    footerIntro:
      "Alle unsere Tagesausflüge ab Marrakesch: Atlas-Trekking, Aït Benhaddou, Ouzoud-Wasserfälle, Ourika-Tal, Essaouira. Von unserem lokalen Berber-Team mit privatem klimatisiertem Transfer, französischsprachigem Guide, Wasser und traditionellem Mittagessen je nach Programm.",
    whyTitle: "Warum einen Tagesausflug bei uns buchen?",
    why: [
      {
        title: "Kleine Gruppen",
        description:
          "Maximal 17 Reisende, meist 2 bis 8. Keine Riesenbusse — mehr Zeit mit Ihrem Guide.",
      },
      {
        title: "Abseits der Touristenpfade",
        description:
          "Wir meiden Touristenfallen. Unsere Guides bevorzugen echte Begegnungen mit Handwerkern und Berberfamilien.",
      },
      {
        title: "Alles inklusive, keine Überraschungen",
        description:
          "Privater Transfer, französischsprachiger Guide, genannte Eintritte, Mineralwasser, Mittagessen je nach Programm.",
      },
      {
        title: "Schnelle Bestätigung",
        description:
          "Buchung innerhalb von 2 Stunden bestätigt. Kostenlose Stornierung bis 48 Stunden vor Abfahrt.",
      },
    ],
    faqs: [
      {
        question: "Was kostet ein Tagesausflug in Marokko?",
        answer:
          "Rechnen Sie mit 70–130 €/Person für klassische Ausflüge (Ourika, 3 Täler). 130–200 €/Person für entferntere Ziele (Aït Benhaddou, Ouzoud, Essaouira).",
      },
      {
        question: "Welche Abfahrtszeiten?",
        answer:
          "Abfahrt zwischen 7 und 9 Uhr vom Hotel, Rückkehr zwischen 17 und 20 Uhr je nach Ziel.",
      },
      {
        question: "Was soll ich mitbringen?",
        answer:
          "Bequeme Kleidung, feste Schuhe, Mütze, Sonnencreme und Kamera. Mineralwasser ist inklusive.",
      },
      {
        question: "Sind Ausflüge kinderfreundlich?",
        answer: "Ja, die meisten sind familienfreundlich. Wir passen das Tempo an und bieten kostenlose Kindersitze.",
      },
      {
        question: "Kann ich einen Ausflug privatisieren?",
        answer: "Ja, ohne großen Aufpreis. Volle Kontrolle über Zeiten und Stopps.",
      },
    ],
    items: {
      ourika: {
        title: "Ourika-Tal — Privater Tagesausflug",
        badge: "Beliebt",
        duration: "1 T",
        description:
          "Berberdörfer, spektakuläre Wasserfälle und authentisches Leben nur 1 Stunde von Marrakesch.",
      },
      agafay: {
        title: "Agafay-Wüste — Tagesausflug",
        badge: "Highlight",
        duration: "1 T",
        description:
          "Steinwüste 45 Min. von Marrakesch: Kamelritt, Sonnenuntergang und Berber-Dinner mit Atlas-Blick.",
      },
      imlil: {
        title: "Imlil & Mount Toubkal — Atlas-Wanderung",
        badge: "Favorit",
        duration: "1 T",
        description:
          "Erkunden Sie Imlil (1740 m), Tor zum Toubkal, Berberdouars und alpine Panoramen.",
      },
      "trois-vallees": {
        title: "3 Täler im Hohen Atlas — 4×4 Tag",
        badge: "Neu",
        duration: "1 T",
        description:
          "Ourika, Setti Fatma und Oukaimeden (2650 m): das Beste des Atlas an einem Tag.",
      },
      ouzoud: {
        title: "Ouzoud-Wasserfälle — Tagesausflug",
        badge: "Bestseller",
        duration: "1 T",
        description:
          "Marokkos höchste Wasserfälle (110 m), wilde Berberaffen und jahrhundertealte Olivenhaine.",
      },
      essaouira: {
        title: "Essaouira — UNESCO-Medina & Atlantikküste",
        badge: "Beliebt",
        duration: "1 T",
        description:
          "UNESCO-Medina, lebhafter Fischhafen, Thuya-Handwerk und einzigartiges Atlantiklicht.",
      },
      "ait-benhaddou": {
        title: "Aït Benhaddou UNESCO & Ouarzazate",
        badge: "Unverzichtbar",
        duration: "1 T",
        description:
          "Tizi-n-Tichka-Pass (2260 m), UNESCO-Kasbah und Ouarzazate, Hollywood Afrikas.",
      },
      casablanca: {
        title: "Casablanca — Hassan-II-Moschee Privattag",
        badge: "Neu",
        duration: "1 T",
        description:
          "Hassan-II-Moschee (3. größte der Welt), Art Déco und Atlantik-Corniche.",
      },
      "agadir-taghazout": {
        title: "Agadir & Taghazout — Surf & Atlantikstrand",
        badge: "Neu",
        duration: "1 T",
        description:
          "Entdecken Sie Agadir und charmantes Taghazout, das berühmte Surfdorf an der Atlantikküste.",
      },
    },
  },
  excursionDetail: {
    breadcrumbHome: "Startseite",
    breadcrumbAll: "Alle Erlebnisse",
    about: "Über diese Reise",
    video: "Video der Exkursion",
    highlights: "Highlights",
    itinerary: "Tagesprogramm",
    included: "Inklusive",
    notIncluded: "Nicht inklusive",
    groupPricing: "Gruppentarife",
    faq: "Häufige Fragen",
    whyBook: "Warum bei Red Nomad buchen?",
    book: "Buchen",
    requestQuote: "Angebot anfordern",
    freeCancel: "Kostenlose Stornierung 48h vorher",
    instantConfirm: "Sofortige Bestätigung",
    duration: "Dauer",
    group: "Gruppe",
    departure: "Abfahrt",
    languages: "Sprachen",
    reviews: "Bewertungen",
    from: "Ab",
    perPerson: "/ Person",
    perTrip: "/ Fahrt",
    tripPricing: "Fahrpreis",
    flatPriceNote: "Pauschalpreis für Ihr privates Fahrzeug",
    totalFor2: "für 2 (gesamt)",
    discover: "Entdecken",
    readyTitle: "Bereit für das Abenteuer?",
    readyCta: "Reise individuell gestalten",
  },
  activities: {
    eyebrow: "Was Sie erleben",
    title: "Top-Aktivitäten in Marokko",
    description:
      "Authentische Erlebnisse, handverlesen von unserem Berber-Team",
    viewAll: "Alle Aktivitäten ansehen",
    items: {
      camel: "Kamelritt",
      tent: "Luxus-Wüstencamp",
      balloon: "Heißluftballon über Marrakesch",
      chef: "Marokkanischer Kochkurs",
      sunset: "Wüstendinner & Sonnenuntergang",
      spa: "Traditionelles marokkanisches Hammam & Spa",
      hiking: "Wandern & Natur im Atlas",
      quad: "Quad & Buggy in der Wüste",
    },
  },
  whyUs: {
    eyebrow: "Warum wir",
    title: "Authentisches Marokko von denen, die es leben",
    description:
      "Keine ausländische Agentur mit lokaler Auslagerung. Ein Berber-Team, das jede Reise mit der Gastfreundschaft und Tradition des echten Marokko gestaltet.",
    cta: "Meine individuelle Reise planen",
    features: {
      guides: {
        title: "Lokale Berber-Guides",
        description:
          "Geboren und aufgewachsen im Atlas, in der Sahara und in den Tälern. Sie kennen die Dörfer, Pässe und Familien.",
      },
      custom: {
        title: "Maßgeschneiderte Abenteuer",
        description:
          "Privates Camp, Trek abseits des GPS, Offroad-Routen. Wir gestalten Ihre Reise in Ihrem Tempo.",
      },
      support: {
        title: "Ein Ansprechpartner rund um die Uhr",
        description:
          "Direkter WhatsApp-Kontakt mit Ihrem Berater während des gesamten Aufenthalts. Kein Chatbot, kein Callcenter.",
      },
      tested: {
        title: "Alles vor Ort getestet",
        description:
          "Kein Hotel, Camp oder Fahrer, den wir nicht persönlich geprüft haben. Keine bösen Überraschungen.",
      },
    },
    stats: {
      "0": "Jahre Erfahrung",
      "1": "Durchgeführte Reisen",
      "2": "Reiseziele",
      "3": "Durchschnittsbewertung",
    },
  },
  testimonials: {
    eyebrow: "Verifizierte Google-Bewertungen",
    title: "Was unsere Reisenden sagen",
    subtitle:
      "verifizierte Google-Bewertungen · {rating}/5 Durchschnitt · 96 % zufriedene Reisende",
    readAll: "Alle {count} Google-Bewertungen lesen",
    items: {
      claire: {
        date: "vor 2 Monaten",
        text: "Wir haben dieses Unternehmen für unsere Transfers während unseres Marrakesch-Urlaubs genutzt. Perfekter Service mit 2 kleinen Kindern, Kindersitze und einwandfreie Kommunikation. Wir werden Hamid auf jeden Fall wieder kontaktieren!",
      },
      adil: {
        date: "vor 1 Monat",
        text: "Eine seriöse Agentur mit hochwertigem Service. Immer aufmerksam, reaktionsschnell und zuverlässig. Eine echte Freude, mit ihnen zusammenzuarbeiten.",
      },
      genevieve: {
        date: "vor 7 Monaten",
        text: "Perfekter Service, Freundlichkeit, Geduld, da wir oft zu spät waren, modernes und sehr sauberes Fahrzeug. Vielen Dank.",
      },
      salvatore: {
        date: "vor 3 Monaten",
        text: "Toller Service und Professionalität. Vielen Dank Hamid, bis bald.",
      },
    },
  },
  destinations: {
    eyebrow: "Reiseziele",
    title: "Außergewöhnliche Reiseziele",
    viewAll: "Alle Reiseziele",
    breadcrumbAll: "Alle Reiseziele",
    names: {
      marrakech: "Marrakesch",
      merzouga: "Merzouga",
      "nord-maroc": "Nordmarokko",
      fes: "Fès",
      essaouira: "Essaouira",
      megdaz: "Megdaz",
      agadir: "Agadir",
      oualili: "Fès (Oualili)",
    },
    items: {
      marrakech: { badge: "Kaiserstadt" },
      merzouga: { badge: "Sahara-Wüste" },
      "nord-maroc": { badge: "Küste & Rif" },
      fes: { badge: "UNESCO-Medina" },
      essaouira: { badge: "Atlantikperle" },
      megdaz: { badge: "Authentischer Atlas" },
      agadir: { badge: "Südküste" },
      oualili: { badge: "Antike Stätten" },
    },
  },
  newsletter: {
    badge: "Kostenloser Reiseführer inklusive",
    title: "Bleiben Sie inspiriert",
    description:
      "Erhalten Sie unsere besten Angebote und Reisetipps für Marokko",
    placeholder: "Ihre E-Mail-Adresse",
    submit: "Abonnieren",
    success: "Vielen Dank! Prüfen Sie Ihren Posteingang.",
    disclaimer: "Kein Spam. Abmeldung mit einem Klick.",
    promoMessage: "Ihr Willkommenscode: {code} (-{percent} % auf Ihre Buchung)",
    error: "Anmeldung derzeit nicht möglich. Bitte versuchen Sie es später erneut.",
  },
  booking: {
    title: "Online buchen",
    subtitle: "Garantierter Preis, sofortige Bestätigung",
    date: "Abreisedatum",
    travelers: "Reisende",
    addonsTitle: "Extras",
    perPerson: "/Pers.",
    perGroup: "/Gruppe",
    name: "Vollständiger Name",
    email: "E-Mail",
    phone: "Telefon / WhatsApp",
    notes: "Nachricht (optional)",
    notesPlaceholder: "Hotel, besondere Wünsche…",
    promo: "Gutscheincode",
    promoPlaceholder: "z. B. NOMAD5",
    promoNote: "Der Rabatt wird im nächsten Schritt angewendet.",
    summaryBase: "Erlebnis",
    summaryAddons: "Extras",
    total: "Gesamt",
    deposit: "Anzahlung jetzt ({percent} %)",
    balance: "Restbetrag vor Ort",
    submitPay: "Anzahlung leisten",
    submitRequest: "Anfrage senden",
    submitting: "Wird gesendet…",
    requestNote: "Jetzt keine Zahlung: Wir bestätigen die Verfügbarkeit innerhalb von 2 Std.",
    secureNote: "Sichere Zahlung. Kostenlose Stornierung bis 48 Std. vorher.",
    orWhatsapp: "Oder per WhatsApp buchen",
    errorGeneric: "Ein Fehler ist aufgetreten. Prüfen Sie das Formular oder kontaktieren Sie uns per WhatsApp.",
    addons: {
      airportTransfer: "Privater Flughafentransfer",
      camel: "Kamelritt",
      quad: "Quad in der Wüste",
      sunset: "Abendessen bei Sonnenuntergang",
      balloon: "Heißluftballonfahrt",
      chef: "Marokkanischer Kochkurs",
      spa: "Hammam & Spa",
      privateGuide: "Privater Guide",
      photographer: "Professioneller Fotograf",
    },
    confirmation: {
      metaTitle: "Ihre Buchung",
      titlePaid: "Buchung bestätigt",
      titlePending: "Anfrage erhalten",
      titleCancelled: "Buchung storniert",
      introPaid: "Danke {name}! Ihre Anzahlung ist eingegangen und Ihr Platz reserviert. Eine Bestätigung wurde per E-Mail versendet.",
      introPending: "Danke {name}! Wir prüfen die Verfügbarkeit und melden uns innerhalb von 2 Std.",
      introCancelled: "Diese Buchung wurde storniert. Kontaktieren Sie uns, wenn Sie sie reaktivieren möchten.",
      reference: "Referenz",
      experience: "Erlebnis",
      date: "Datum",
      travelers: "Reisende",
      options: "Extras",
      discount: "Rabatt",
      total: "Gesamt",
      depositPaid: "Anzahlung bezahlt",
      depositDue: "Fällige Anzahlung",
      balanceDue: "Restbetrag vor Ort",
      payNow: "Jetzt Anzahlung leisten",
      contactWhatsapp: "Schreiben Sie uns auf WhatsApp",
      whatsappMessage: "Hallo Arganis Nomad, ich melde mich wegen meiner Buchung {reference}",
      upsellTitle: "Brauchen Sie einen Flughafentransfer?",
      upsellText: "Ihr Fahrer erwartet Sie in der Ankunftshalle mit einem Namensschild. Mit einer Nachricht gebucht.",
      backHome: "Zurück zur Startseite",
    },
    emails: {
      subjectPaid: "Buchung bestätigt – {reference}",
      subjectPending: "Wir haben Ihre Anfrage erhalten – {reference}",
      greeting: "Hallo {name},",
      bodyPaid: "Ihre Anzahlung ist eingegangen: Ihre Buchung ist bestätigt. Ihr Guide meldet sich am Tag vor der Abreise.",
      bodyPending: "Vielen Dank für Ihre Anfrage. Wir prüfen die Verfügbarkeit und melden uns innerhalb von 2 Std.",
      viewBooking: "Meine Buchung ansehen",
      signoff: "Bis bald in Marokko,\nIhr Arganis Nomad Team",
      newsletterSubject: "Willkommen bei Arganis Nomad – Ihr -{percent} %-Code",
      newsletterBody: "Danke für Ihre Anmeldung! Mit dem Code {code} erhalten Sie {percent} % Rabatt auf Ihre Buchung.",
    },
  },
  footer: {
    ctaTitle: "Bereit für das Abenteuer?",
    ctaDescription:
      "Gestalten Sie Ihre maßgeschneiderte Reise im Herzen des traditionellen Marokko",
    customTrip: "Individuelle Reise",
    about:
      "Ihr vertrauenswürdiger Partner für maßgeschneiderte Touren und private Transfers in Marokko — vom Flughafen bis zu den Sahara-Dünen.",
    discover: "Entdecken",
    company: "Unternehmen",
    newsletter: "Newsletter",
    newsletterDescription:
      "Erhalten Sie unsere besten Angebote und Reiseinspiration",
    blog: "Blog",
    companyLinks: [
      "Über uns",
      "Kontakt",
      "FAQ",
      "AGB",
      "Datenschutz",
      "Erstattungen",
    ],
    securePayment: "Sichere Zahlung",
    multiCurrency: "Mehrwährung",
    certified: "Tourismus-zertifiziert",
    copyright: "Alle Rechte vorbehalten.",
    legal:
      "RC: 152895 · ICE: 00356224500026 · Touristentransport-Lizenz Nr. 2674/TOUR/2024",
    contactForm: {
      title: "Senden Sie uns eine Nachricht",
      description: "Beschreiben Sie Ihre Reise, wir melden uns schnell bei Ihnen.",
      nameLabel: "Name",
      emailLabel: "E-Mail",
      namePlaceholder: "Ihr Name",
      emailPlaceholder: "Ihre E-Mail",
      messagePlaceholder: "Ihre Nachricht (Daten, Reiseziele, Gruppengröße…)",
      submit: "Per E-Mail senden",
      subjectPrefix: "Reiseanfrage",
    },
  },
  cookies: {
    message:
      "Wir verwenden Cookies, um Ihr Erlebnis zu verbessern. Durch die weitere Nutzung akzeptieren Sie unsere Datenschutzrichtlinie.",
    decline: "Ablehnen",
    accept: "Akzeptieren",
  },
};
