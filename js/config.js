/*
 * ============================================================
 *  KONFIGURATION: Hier werden alle Inhalte der Seite gepflegt.
 *  Einfach die Werte zwischen den Anführungszeichen ändern,
 *  speichern, hochladen. Fertig.
 * ============================================================
 */
window.SITE_CONFIG = {
  // --- Firma & Person -----------------------------------------
  firmenname: "Firmenname",            // z.B. "Luftbild Müller"
  inhaber: "Vorname Nachname",          // Name des Piloten
  region: "Region / Stadt",             // z.B. "Raum Stuttgart"

  // --- Kontakt -------------------------------------------------
  // Telefonnummer so, wie sie angezeigt werden soll:
  telefonAnzeige: "+41 00 000 00 00",
  // Telefonnummer international, nur Ziffern, ohne +, ohne Leerzeichen
  // (wird für den Anruf-Link und für WhatsApp genutzt):
  telefonInternational: "41000000000",
  email: "kontakt@example.com",
  // Vorausgefüllter Text, wenn jemand auf "WhatsApp" klickt:
  whatsappText: "Hallo, ich interessiere mich für Drohnenaufnahmen.",

  // --- Kontaktformular (FormSubmit.co) ------------------------
  // Hier die E-Mail-Adresse eintragen, an die Anfragen gehen.
  // Nach der ersten Testanfrage schickt FormSubmit eine
  // Bestätigungsmail an diese Adresse: Link darin anklicken, fertig.
  // Danach kann hier statt der E-Mail der zufällige Code von
  // FormSubmit stehen (versteckt die Adresse vor Spam-Bots).
  formularEmpfaenger: "kontakt@example.com",

  // --- Social Media (leer lassen = wird nicht angezeigt) ------
  instagram: "",   // z.B. "https://instagram.com/deinname"
  youtube: "",
  tiktok: "",

  // --- Hero-Video (großes Video ganz oben) --------------------
  // Mehrere Quellen = Fallback, falls eine nicht lädt.
  // Eigenes Video: Datei in den Ordner "videos" legen und z.B.
  // "videos/showreel.mp4" eintragen.
  heroVideo: [
    "videos/barbershop.mp4"
  ],
  // Standbild, das angezeigt wird, bis das Video geladen ist:
  heroPoster: "img/barbershop.jpg",

  // Eigenes Hero-Video fürs Handy (Hochformat). Ideal ist ein echtes
  // 9:16-Video. Bei einem Querformat-Video bestimmt "heroAusschnittMobil",
  // welcher Teil gezeigt wird ("0% 50%" = links, "100% 50%" = rechts).
  heroVideoMobil: ["videos/barbershop.mp4"],
  heroPosterMobil: "img/barbershop.jpg",
  heroAusschnittMobil: "35% 50%",

  // --- Portfolio ----------------------------------------------
  // Jeder Eintrag ist eine Kachel in der Galerie.
  //  titel:     Überschrift der Kachel
  //  kategorie: "geschaefte" | "gewerbe" | "landschaft" | "events" | "immobilien"
  //  video:     Pfad zur MP4-Datei (z.B. "videos/haus-1.mp4") oder Link
  //  youtube:   ALTERNATIV zu "video": YouTube-ID (der Teil nach "v=")
  //  platzhalter: true = Hinweis "Beispielvideo" wird angezeigt.
  //               Auf false setzen bzw. löschen, sobald echte Videos drin sind.
  portfolio: [
    {
      titel: "Barbershop: Flug durch den Salon",
      kategorie: "geschaefte",
      video: "videos/barbershop.mp4",
      vorschaubild: "img/barbershop.jpg",
      platzhalter: false
    },
    {
      titel: "Seeufer im Abendlicht",
      kategorie: "landschaft",
      video: "https://assets.mixkit.co/videos/31967/31967-720.mp4",
      platzhalter: true
    },
    {
      titel: "Burg & Ausflugsziel",
      kategorie: "landschaft",
      video: "https://assets.mixkit.co/videos/31462/31462-720.mp4",
      platzhalter: true
    },
    {
      titel: "Firmensitz mit Logistikhalle",
      kategorie: "gewerbe",
      video: "videos/firma.mp4",
      vorschaubild: "img/firma.jpg",
      platzhalter: true
    },
    {
      titel: "Ortschaft im Winter",
      kategorie: "landschaft",
      video: "https://assets.mixkit.co/videos/31943/31943-720.mp4",
      platzhalter: true
    },
    {
      titel: "Stadtpanorama",
      kategorie: "gewerbe",
      video: "https://assets.mixkit.co/videos/28355/28355-720.mp4",
      platzhalter: true
    },
    {
      titel: "Wohnanlage am See",
      kategorie: "immobilien",
      video: "videos/see-wohnanlage.mp4",
      vorschaubild: "img/see-wohnanlage.jpg",
      platzhalter: true
    },
    {
      titel: "Einfamilienhaus im Abendlicht",
      kategorie: "immobilien",
      video: "videos/haus-abendlicht.mp4",
      vorschaubild: "img/haus-abendlicht.jpg",
      platzhalter: true
    },
    {
      titel: "Hafen & Skyline bei Sonnenuntergang",
      kategorie: "landschaft",
      video: "https://assets.mixkit.co/videos/28363/28363-720.mp4",
      platzhalter: true
    }
  ]
};
