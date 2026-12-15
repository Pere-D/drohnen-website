# Drohnen-Website

Website für einen Drohnen-Dienstleister: Drohnenvideos und Luftaufnahmen für Immobilien und Unternehmen.
Reines HTML, CSS und JavaScript, ohne Build-Schritt. Läuft kostenlos über GitHub Pages.

## Inhalte ändern

Fast alles steht in **`js/config.js`**:

| Was | Wo in `config.js` |
|---|---|
| Firmenname, Name, Region | `firmenname`, `inhaber`, `region` |
| Telefon, WhatsApp, E-Mail | `telefonAnzeige`, `telefonInternational`, `email` |
| Empfänger des Kontaktformulars | `formularEmpfaenger` |
| Instagram / YouTube / TikTok | `instagram`, `youtube`, `tiktok` |
| Großes Video oben | `heroVideo` |
| Video-Galerie | `portfolio` |

Die Datei lässt sich direkt auf GitHub bearbeiten: Datei öffnen, Stift-Symbol, ändern, "Commit changes". Nach ca. 1 Minute ist die Seite aktualisiert.

Texte zu Leistungen, Ablauf, FAQ und "Über mich" stehen direkt in `index.html`.
Farben und Schriften stehen oben in `css/style.css` (dunkles Farbschema: `--ground` ist der Hintergrund, `--ink` die Schrift, `--signal` der Akzent, `--rec` der rote REC-Punkt). Die Animationen (Cursor, Scroll-Effekte, Video-Vorschau bei den Leistungen) stecken in `js/fx.js` und schalten sich bei "Bewegung reduzieren" automatisch ab. Schriften: Archivo und JetBrains Mono, lokal eingebunden (keine Google-Server).

## Eigene Videos einbauen

1. MP4-Datei in den Ordner `videos/` hochladen (max. 100 MB pro Datei, besser unter 50 MB).
2. In `config.js` beim Portfolio-Eintrag `video: "videos/dateiname.mp4"` eintragen und `platzhalter: false` setzen.
3. Für das Video ganz oben: `heroVideo: ["videos/showreel.mp4"]`.

Alternativ YouTube: `youtube: "VIDEO-ID"` statt `video`.

Echte Aufnahmen: Showreel, Barbershop (3 Clips), Café. Platzhalter (KI-generiert mit Google Gemini, als "Beispiel" markiert): Firmensitz, Wohnanlage am See.

## Kontaktformular einrichten (einmalig)

Das Formular nutzt [FormSubmit](https://formsubmit.co/) (kostenlos, ohne Anmeldung).

1. In `config.js` bei `formularEmpfaenger` die echte E-Mail-Adresse eintragen.
2. Auf der Live-Seite das Formular einmal absenden.
3. FormSubmit schickt eine Bestätigungsmail an diese Adresse. Den Link darin anklicken.
4. Ab jetzt kommen alle Anfragen per E-Mail an.
5. Optional: In der Bestätigungsmail steht ein zufälliger Code. Diesen statt der E-Mail bei `formularEmpfaenger` eintragen, dann ist die Adresse vor Spam-Bots versteckt.

## Vor dem Livegang

- [ ] Kontaktdaten in `config.js`
- [ ] Impressum (`impressum.html`) mit Anschrift ausfüllen
- [ ] Datenschutzerklärung (`datenschutz.html`) prüfen
- [ ] Angaben prüfen (4K, 48 h Express-Lieferung im Intro)
- [ ] Restliche Beispielvideos durch eigene ersetzen (Barbershop ist echt) (die Videos in `videos/` sind KI-generiert mit Google Gemini und nur Platzhalter, sie dürfen nicht als echte Referenzen ausgegeben werden)
- [ ] Formular einmal testen und bei FormSubmit bestätigen

## Lizenz

Quellcode: MIT (siehe `LICENSE`). Videos, Fotos und Firmeninhalte sind davon ausgenommen.
