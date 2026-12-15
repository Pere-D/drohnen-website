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
    "videos/hero-showreel.mp4"
  ],
  // Standbild, das angezeigt wird, bis das Video geladen ist:
  heroPoster: "img/hero-showreel.jpg",
  // Abspielgeschwindigkeit des Hero-Videos (1 = normal, 0.6 = langsamer):
  heroTempo: 0.6,

  // Eigenes Hero-Video fürs Handy (Hochformat 9:16). Bei einem
  // Querformat-Video bestimmt "heroAusschnittMobil", welcher Teil
  // gezeigt wird ("0% 50%" = links, "100% 50%" = rechts).
  heroVideoMobil: ["videos/barbershop-hochformat.mp4"],
  heroPosterMobil: "img/barbershop-hochformat.jpg",
  heroAusschnittMobil: "50% 50%",

  // Video im Abschnitt "Über mich":
  ueberMichVideo: "videos/pilot.mp4",

  // --- Portfolio ----------------------------------------------
  // Jeder Eintrag ist eine Kachel in der Galerie.
  //  titel:     Überschrift der Kachel
  //  kategorie: "geschaefte" | "gewerbe" | "landschaft" | "events" | "immobilien"
  //  video:     Pfad zur MP4-Datei (z.B. "videos/haus-1.mp4") oder Link
  //  youtube:   ALTERNATIV zu "video": YouTube-ID (der Teil nach "v=")
  //  gross:     true = grosse Kachel (z.B. fürs Showreel)
  //  hochformat: true = hohe Kachel für Videos im Hochformat (9:16)
  //  platzhalter: true = Hinweis "Beispiel" wird angezeigt.
  //               Auf false setzen bzw. löschen, sobald echte Videos drin sind.
  portfolio: [
    {
      titel: "Showreel: Best of 2026",
      kategorie: "landschaft",
      video: "videos/showreel-2026.mp4",
      vorschaubild: "img/showreel-2026.jpg",
      gross: true,
      platzhalter: false
    },
    {
      titel: "Barbershop: Flug durch den Salon",
      kategorie: "geschaefte",
      video: "videos/barbershop.mp4",
      vorschaubild: "img/barbershop.jpg",
      platzhalter: false
    },
    {
      titel: "Barbershop: Am Spiegel",
      kategorie: "geschaefte",
      video: "videos/barbershop-spiegel.mp4",
      vorschaubild: "img/barbershop-spiegel.jpg",
      platzhalter: false
    },
    {
      titel: "Café: Aussenansicht",
      kategorie: "geschaefte",
      video: "videos/cafe-aussen.mp4",
      vorschaubild: "img/cafe-aussen.jpg",
      hochformat: true,
      platzhalter: false
    },
    {
      titel: "Barbershop: Reel im Hochformat",
      kategorie: "geschaefte",
      video: "videos/barbershop-hochformat.mp4",
      vorschaubild: "img/barbershop-hochformat.jpg",
      hochformat: true,
      platzhalter: false
    },
    {
      titel: "Firmensitz mit Logistikhalle",
      kategorie: "gewerbe",
      video: "videos/firma.mp4",
      vorschaubild: "img/firma.jpg",
      platzhalter: true
    },
    {
      titel: "Wohnanlage am See",
      kategorie: "immobilien",
      video: "videos/see-wohnanlage.mp4",
      vorschaubild: "img/see-wohnanlage.jpg",
      platzhalter: true
    }
  ]
};
