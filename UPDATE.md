# Update vom 05.12.2026

## Neu

- Admin-Menü „Gegenstände & Fragmente …“: zeigt alle Gegenstände mit ✓/○. Jeder lässt sich einzeln geben oder wegnehmen; dazu Fragmente (0–5), „Herzen auffüllen“ und „Alle geben“.
- Admin-Menü „Achievements freischalten …“: Liste aller Achievements. Jedes lässt sich einzeln an- oder ausschalten; dazu „Alle freischalten“.
- „Achievements zurücksetzen“ fragt erst: „Möchtest du alle Achievements zurücksetzen?“ (Ja / Nein, „Nein“ ist vorgewählt).
- „Benutzer verwalten“: Ein Klick auf ein Konto (auch das eigene) öffnet die Auswahl „porten nach“ mit Kapitel und Abschnitt (oder Kapitelanfang). Das eigene Konto wird sofort geportet. Andere Spieler werden innerhalb von 30 Sekunden geportet, wenn sie online sind, sonst beim nächsten Einloggen. Sie sehen dann die Meldung „Der Admin hat dich zu Kapitel … geportet.“
- Konto-Pflicht: „Neues Spiel“ und „Fortsetzen“ gehen erst, wenn man registriert und eingeloggt ist. Sonst öffnet sich das Registrieren-Fenster.
- Benutzername: 8–16 Zeichen, nur Buchstaben oder Buchstaben mit Zahlen. Nur Zahlen oder Sonderzeichen werden abgelehnt (im Spiel und auf dem Server).
- Admin-Übersicht „Benutzer verwalten“: Status online (grün) / offline (rot), E-Mail, Kapitel und Abschnitt, IP-Adresse und Betriebssystem. Die Liste aktualisiert sich alle 15 Sekunden.
- Das Spiel meldet dem Server den Fortschritt, sobald er sich ändert, sonst alle 30 Sekunden. Wer 90 Sekunden nichts meldet oder sich abmeldet, gilt als offline.
- `npm run dev` startet jetzt `spiel/dev-server.mjs`: zeigt das Spiel aus `dist` und bildet die Konto-Schnittstelle ohne PHP nach. Lokale Konten liegen in `.lokal/konten.json` (in `.gitignore`). Lokal wird „DennisSunshineTV“ Sysadmin.
- Kapitel 9 – Das Reich ohne Erinnerung, spielbar mit 5 Abschnitten:
  1. Das Schattenreich (schwebende Inseln, drei verlorene Erinnerungen)
  2. Die Hallen der Vergangenheit (drei Erinnerungsspiegel)
  3. Der Ursprung des Verrats (versiegelter Spiegel, Wahrheit über den Anhänger)
  4. Die Festung des Vergessens (Dungeon mit drei Prüfungen)
  5. Der Kampf gegen den ersten Hüter (Endkampf gegen Morvath)
- Nach dem Ende von Kapitel 8 startet Kapitel 9 über „Fortsetzen“.
- Kapitel 8 – Das Erbe der Hüter, spielbar mit 5 Abschnitten:
  1. Die Wahrheit über Luma
  2. Die Verteidigung von Elarion
  3. Die Halle der Hüter
  4. Der Hüterstein (neuer Gegenstand)
  5. Der erste Hüter (Morvath)
- Nach dem Ende von Kapitel 7 startet Kapitel 8 über „Fortsetzen“.
- Zwei Vollbild-Knöpfe unten rechts: „Vollbild [4:3]“ behält die Bildform, „Vollbild [16:9]“ füllt den ganzen Bildschirm. „Vollbild beenden“ steht immer rechts.
- Kapitel 7 – Die Stadt der ersten Erinnerung, spielbar mit 5 Abschnitten:
  1. Die vergessenen Straßen
  2. Der Platz der alten Hüter
  3. Das Haus der letzten Forscher
  4. Der Turm der ersten Erinnerung (Dungeon mit drei Prüfungen)
  5. Die Stimme der Mutter
- Nach dem Ende von Kapitel 6 startet Kapitel 7 über „Fortsetzen“.
- `story/`: Kapiteltexte und Bilder als Vorlage für die nächsten Kapitel.

## Geändert

- `npm run dev` zeigt jetzt das Spiel aus `dist` (Vite-Vorschau auf Port 5173). Die alte Platzhalterseite aus `src/` startet mit `npm run dev:platzhalter`.
- Die Startseite des Spiels ist unverändert.
- Neue, besser lesbare Schrift (Jersey 10, etwas dünner gezeichnet) für Menüs, Dialoge und Anzeigen. Ziffern und Umlaute sind klar erkennbar. Das Logo „AEVORIN“ und der Untertitel bleiben in der alten Schrift.
- Der Benutzername oben rechts steht jetzt in einem Kasten in derselben Größe wie die Knöpfe.
- Die Namen über den Dialogen stehen mittig in ihrem Kästchen.
- Die Admin-Listen zeigen höchstens 7 Einträge und scrollen mit (▲/▼). „Kapitel 9“ und „Zurück“ stehen so wieder im Fenster.
- Das Kapitel-Menü rückt die Einträge enger zusammen, damit 9 und mehr Kapitel hineinpassen.

## Hinweise

- Neue Dateien: `dist/assets/index-ef7dlJVU.js` und `dist/assets/jersey-10.woff2`. Beide müssen mit `git add -f` hinzugefügt werden.
- `dist/api/account.php` ist geändert und muss neu auf den Webspace. Neu sind die Aktion `admin_teleport` und die Spalte `teleport`. Die neuen Datenbank-Spalten legt das Skript beim ersten Aufruf selbst an.
- Auf dem Webspace wird Sysadmin, wer in `config.php` als `ADMIN_USERNAME` eingetragen ist.
- Die IP-Adressen sind personenbezogene Daten. Darauf sollte die Datenschutzerklärung hinweisen.

# Update vom 04.12.2026

## Neu

- Kapitel 6 – Die Welt hinter dem Vergessen, spielbar mit 5 Abschnitten:
  1. Das zerbrochene Heiligtum
  2. Die Welt zwischen den Zeiten
  3. Der Fluss der Vergangenheit
  4. Der Wächter der verlorenen Seelen (neuer Bosskampf)
  5. Das Zeichen der Wahrheit
- Nach dem Ende von Kapitel 5 startet Kapitel 6 über „Fortsetzen“.
- Kapitel 6 erscheint im Kapitel-Menü und im Admin-Sprung (Kapitel/Abschnitt springen).

## Geändert

- `spiel/aevorin.js`: lesbare Fassung des Spielcodes. Hier werden ab jetzt Änderungen gemacht.
- `spiel/build.mjs` und `npm run spiel`: bauen `spiel/aevorin.js` zur Datei `dist/assets/index-<hash>.js` und tragen sie in `dist/index.html` ein.
- Abschlusstexte von Kapitel 5 weisen auf Kapitel 6 hin.
- Kapitel-Menü und Kapitelende funktionieren mit mehr als 5 Kapiteln.

## Hinweise

- `dist` steht in `.gitignore`. Eine neu gebaute Spieldatei muss mit `git add -f dist/assets/<datei>.js` hinzugefügt werden.
- Die alte Spieldatei `dist/assets/index-CBunuJaU.js` wird nicht mehr geladen.
- `dist/api/config.php` und die Datenbank sind nicht Teil des Repositorys.

# Update vom 02.12.2026

## Neu

- Die Titelmusik wird schon beim Öffnen der Seite gestartet. Blockiert der Browser Autoplay, beginnt sie beim ersten Klick oder Tastendruck.

## Geändert

- `dist/assets/index-CBunuJaU.js`: Audio wird direkt beim Start aktiviert.
- `vite.config.js`: `npm run build` schreibt nach `dist-platzhalter`, damit das Spiel in `dist` nicht gelöscht wird.

## Hinweise

- Der Originalcode des Spiels liegt nicht in diesem Repository. Die Musik-Änderung steckt nur in der gebauten Datei.
- `dist/api/config.php` und die Datenbank sind nicht Teil des Repositorys.
