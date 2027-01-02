# WissenForFun: Video-Werkzeug

Hochkant-Erklärvideos (1080x1920, 30 fps, etwa 20-28 s) mit deutscher Erzählstimme, Untertiteln, eigener Musik und Geräuschen. Alles selbst gezeichnet.

## Ablauf (im Ordner werkzeug/)
1. `sh setup.sh`
2. Neuer Ordner `folgen/<name>/` mit drei Dateien, Vorlage ist `folgen/gabelapfel/`:
   - `script.json`: Liste aus `[Szene, Satz, Pause danach in s]`. Zahlen und Abkürzungen so schreiben, wie man sie spricht ("Tick Tock", "U S A", "Neunzehnhundertdreiundsiebzig").
   - `scenes.js`: `setup()` lädt timing.json (Pfad anpassen!), ruft `captions(T, [[gesprochen, geschrieben], ...])` auf und füllt `SC` mit `{a: Startzeit, f: Zeichenfunktion(t)}`. `S[i]` ist die Startzeit von Satz i; Bewegungen immer daran festmachen.
   - `sfx.json`: Geräusche. Zeit als Zahl oder "Satznummer+Sekunden".
3. `python3 voice.py <name> 2` oder `4` (Stimme und timing.json), siehe Stimmen
4. `python3 render.py <name> stills 0 3 8 ...` und die Bilder ansehen
5. `python3 render.py <name> video`, dann `python3 mix.py <name>` ergibt `folgen/<name>/fertig.mp4`

## Stimmen (Wunsch des Nutzers vom 28.12.2026)
- Stimme 2 (männlich, lebhaft) und Stimme 4 (weiblich, lebhaft) von Video zu Video abwechseln. Zuletzt benutzt: siehe Themenliste, dort immer die Stimme dazuschreiben. Die alte Stimme Thorsten nicht mehr nehmen.
- Modell ist Supertonic 3. Letzte Zeile jeder Beschreibung: "Stimme: Supertonic (KI)".
- Aussprache prüfen: Einzelne Wörter können verrutschen ("der Papst" klang laut Spracherkennung wie "der Pups"). Jeden Satz mit einer Spracherkennung gegenlesen (z. B. sherpa-onnx-whisper-small aus den asr-models von k2-fsa/sherpa-onnx, language='de') und auffällige Sätze umformulieren. "Freistoß" und "Wasserball" klangen undeutlich, "Fußball" und "Strandball" gehen.
- Mit neuer Stimme verschieben sich Satzlängen: feste Zeiten in scenes.js und sfx.json prüfen, vor allem bei zwei Sätzen in einem Eintrag.

## Bausteine in lib.js
tube, ell, rr, pts, fs (Form mit Kontur), text, tag (Schild), arrow, eyes, hand, bein, kaenguru, gabelapfel, frag (Maskottchen Fragezeichen, m=1 Ausrufezeichen), pop/io/out/pr (Bewegung), bg, boden.

Seit 27.12.2026 auch: strahlen, sterne, wolke, konfetti, cyc (Wiederholung), rakete, turm (Greifarme), topf, blatt (Kalenderblatt), jahr (Jahresfigur alt/neu), stadt, wanderer, stern, leuchtstab, fan, menge (Lichterränge).

Seit 28.12.2026 auch: springer (Blick von unten, v=0 parallel bis 1 V-Stil), springerSeite, berge, schneefall, kraehe, pokal, richter, schere, uhr, mitra, kristall, haus, laterne, ton (Schall als Figur).

Seit 29.12.2026 auch: fussball (strand=1 Strandball), tor, kicker (Mensch von vorn oder hinten), schuh (von oben), rasen, tempel, legionaer, konsul, blume, feuerwerk, kerze, loeffel, klecks (form 0 Klecks, 1 Herz, 2 Kartoffel), schale, packung.

Seit 30.12.2026 auch: dartscheibe (hi = Felder einfärben, ges=1 fieses Gesicht), dpos (Punkt auf der Scheibe), dart, ziel (Fadenkreuz), brust (Brustbild, mund, mood, lang), mikro, kessel, stimmlippen, tastentreppe, srakete (Silvesterrakete mit Gesicht), funken (großer Funkenball), salz, sekt (Flasche, korken 0..1). In sfx.json gibt es zusätzlich "still": [["Satz+Sekunden", Dauer]], dann schweigt die Musik kurz vor der Pointe.

Seit 31.12.2026 auch: fernseher (Röhrengerät mit Gesicht oder eigenem Bild), melone (Hut und Fliege für brust), sofa (erst Lehne, dann Figuren, dann Sitz), flagge (britisch), kamera, klappe, korken (breit 0..1), gas, mauer (p = Durchbruch), blase (Nachricht als Figur, dreh=1 Ladekreis), handy, balkenGross, funkmast, lampe. Bei sekt() blendet korken:9 den eingebauten Korken aus. "WLAN" spricht die Stimme undeutlich, besser "Internet zu Hause".

Seit 01.01.2027 auch: flieger (Skispringer mit großem Gesicht, arm=1 rudert), tanne, kniebein (Knie mit Gesicht), hochhaus (n Stockwerke), giraffe, bett (erst 0, dann kopf, dann 1), kopf, wort (sturer Kasten mit Text), buch, klotz und KZ/KC (Klötzchen), gamepad, chip (aus=1 abgestürzt), kopfhoerer. Nach voice.py die Sätze mit `python3 asr.py <folge>` gegenlesen (Modell sherpa-onnx-whisper-small in stimme/ laden).

Seit 02.01.2027 auch: anzeige (Zahlentafel mit Gesicht), kaefig, pechzahl (Kobold mit Zahl), katze (puff 0..1 = Fell aufgestellt), hund, haarmuskel (Haar in der Haut, u 0..1), rad (Speichenrad), auto (von der Seite). Echte Rückwärtsräder: Winkel je Bild um knapp einen Speichenabstand weiterdrehen (30 Bilder pro Sekunde), siehe rueckwaertsrad.

## Länge und Tempo
Stand 29.12.2026, Test auf Wunsch des Nutzers ab 30.12.2026. Am 6.1.2027 mit den Videos vom 27. bis 29.12. vergleichen. Den Grafikstil bis dahin nicht ändern.
- Ziel 20-25 s, höchstens 28 s (etwa 45-65 Wörter, 6-9 Sätze). Genau EINE Idee pro Video. Alle Folgen bis 29.12.2026 sind länger; nur Technik und Stil übernehmen.
- Vor jedem Drehbuch `lernen.md` lesen, dort stehen die aktuellen Regeln und Messwerte.
- Sekunde 0-2: mitten in der Handlung, etwas geht schief oder überrascht (Vorbild freistoss: Ball fliegt vorbei, nach 3 s noch 71 % dabei; ruhige Anfänge wie schneestille nur 35 %). Bild schon in Bewegung, Titel sichtbar. Keine Begrüßung, kein Anlauf.
- Die Panne muss nach spätestens 1,5 s zu sehen sein und im ersten Satz gesagt werden (seit 30.12.2026).
- Einzelvideos (9:00 und 19:00) zu Themen mit Fans: Sport, Musik, Games, Filme, Technik. Die drei meistgesehenen Videos bis 29.12. waren K-Pop, Skispringen und Fußball.
- Mindestens alle 3 s etwas Neues im Bild. Pausen zwischen Sätzen 0.1-0.25 s, nur vor der Pointe länger.
- Auflösung erst im letzten Drittel, Schluss höchstens 2 s.

## Spannung (Wunsch des Nutzers vom 29.12.2026, gilt für alle Videos ab 30.12.2026)
- Vor dem Drehbuch drei verschiedene Einstiege schreiben und den stärksten nehmen. Prüffrage: Will man nach diesem einen Satz unbedingt wissen, wie es ausgeht?
- Eine Figur will etwas, und es steht etwas auf dem Spiel (Tor oder daneben, geschafft oder gescheitert). Nicht nur erklären, sondern erleben lassen.
- Die Frage vom Anfang bleibt offen bis ins letzte Drittel. Nichts davon vorher verraten, auch nicht auf Schildern oder im Titel.
- Um die Mitte (Sekunde 8 bis 12) eine Wendung: eine naheliegende Erklärung, die falsch ist, oder ein "Aber dann ...". Falsches nur zeigen, wenn es sofort klar als falsch aufgelöst wird.
- Jeder Satz muss den nächsten nötig machen. Sätze, die man streichen kann, streichen.
- Bild: Nahaufnahme und Weite wechseln, Zeitlupe oder kurzer Stillstand vor der Pointe, Figuren mit deutlichen Gefühlen. Kein Flackern, keine Reizüberflutung.
- Ton: vor der Pointe kurz still werden, dann Geräusch und Auflösung zusammen.
- Spannung nie durch Übertreibung: Fakten bleiben belegt, keine falschen Versprechen im Einstieg.
- Vor dem Rendern das Drehbuch einmal aus Sicht eines ungeduldigen Zuschauers lesen: An welcher Stelle würde er wegwischen? Diese Stelle ändern.

## Serien
- Plan und Stand stehen in `serien.md`, Suchwünsche der Zuschauer in `nachfrage.md`.
- `serie(name, i, n)` zeichnet das Abzeichen in jeder Szene, `teaser.next = 2; teaser(t, a, 'Frage?')` die Vorschau am Schluss. Mit Abzeichen beginnt der Titel erst bei y=250.
- Jeder Teil ist für sich verständlich und löst seine eigene Frage auf; am Ende neugierig auf den nächsten machen. Der letzte Teil endet mit dem Maskottchen und der Frage zum Mitreden.

## Gestaltung
- Titel als Frage groß im allerersten Bild. Eine Geschichte mit Wendung, am Schluss etwas zum eigenen Leben.
- Kräftige Flächenfarben je Szene, dunkle Kontur. Wichtiges zwischen y=180 und y=1250, Untertitel bei y=1395, darunter nur Fläche (dort liegt die TikTok-Oberfläche).
- Schluss: Maskottchen wird vom ? zum !, dazu "WissenForFun" und eine leichte Frage zum Mitreden (seit 30.12.2026 statt "Jeden Tag ein neues Thema").
- Schilder dürfen keine Figuren oder Titel verdecken.

## Schon verwendete Themen
- 2026-12-26 gabelapfel: Bouncy Apple, Federenergie, Kängurus auf dem Laufband (1973), Achillessehne
- 2026-12-27 turmfang: Wie ein Turm Raketen fängt (Starship-Doppelfang 22.12.2026), Bauchlage, Haltepunkte, keine Landebeine
- 2026-12-27 zwischen-den-jahren: Kalender-Chaos 1/3, verschiedene Neujahrstage im Mittelalter, Festlegung 1691
- 2026-12-27 leuchtstaebe: Wer steuert Konzert-Leuchtstäbe? (BTS in Jakarta), Sitzplatz per App, Bildpunkte, Handydisplay
- 2026-12-28 v-stil: Warum Skispringer im V springen (Vierschanzentournee), Zufall im Training, Punktabzug, Auftrieb
- 2026-12-28 zehn-tage: Kalender-Chaos 2/3, Oktober 1582, elf Minuten pro Jahr, evangelische Länder erst 1700 (Stimme 2)
- 2026-12-28 schneestille: Warum Schnee so still macht, 90 % Luft, Schall in Hohlräumen, harter Schnee wirft Schall zurück (Stimme 4)
- 2026-12-29 freistoss: Warum ein Freistoß um die Kurve fliegt, Magnus-Effekt, bis 10 Drehungen pro Sekunde, bis 4 m auf 30 m (Stimme 2)
- 2026-12-29 januar: Kalender-Chaos 3/3, Römer, März als erster Monat, Konsuln ab 153 v. Chr. am 1. Januar, umstritten (Stimme 4)
- 2026-12-29 bleigiessen: Warum es kein Bleigießen mehr gibt, 71 % Blei im Test, Grenze 0,3 %, Wachsgießen (Stimme 2)
- 2026-12-30 dartscheibe: Warum liegt neben der 20 die 1? (Darts-WM), kleine Zahlen neben großen, Tipp links unter die Mitte (Stimme 4)
- 2026-12-30 feuerwerksfarben: Silvester-Geheimnisse 1/3, Strontium, Barium, Natrium, Kupfer, warum Blau schwer ist (Stimme 2)
- 2026-12-30 pfeifregister: Wie singt man so extrem hoch? 9 Opernsängerinnen, 20.000 Bilder pro Sekunde, Stimmlippen klatschen (Stimme 4)
- 2026-12-31 dinner: Warum kennt England Dinner for One kaum? 1963 vom NDR auf Englisch gefilmt, erst 2018 im britischen Fernsehen (Stimme 2)
- 2026-12-31 sektkorken: Silvester-Geheimnisse 2/3, Korken etwa 70 km/h, Gas mit Überschall, Stoßwelle und Korkenausdehnung (Stimme 4)
- 2026-12-31 handynetz: Warum hängt deine Neujahrs-Nachricht? Balken zeigen nur die Funkstrecke, geteilte Kapazität der Funkzelle (Stimme 2)
- 2027-01-01 skihoehe: Wie hoch fliegen Skispringer wirklich? (Neujahrsspringen), meist unter 5 m, Hang folgt der Flugbahn (Stimme 4)
- 2027-01-01 vorsaetze: Silvester-Geheimnisse 3/3, etwas lassen 47 %, etwas Neues anfangen 59 %, Studie aus Schweden (Stimme 2)
- 2027-01-01 killscreen: Tetris stürzt ab, warum jubelt er? Level 29, Fingertrommeln, Level 157, 13-Jähriger (Stimme 4)

- 2027-01-02 bogey: Warum ist 169 beim Darts schlechter als 170? (Darts-WM, Halbfinale), letzter Pfeil Doppel oder Mitte, sieben Pechzahlen (Stimme 2)
- 2027-01-02 gaensehaut: Körper-Rätsel 1/3, Muskel am Haar, Fell wärmt und macht groß, beim Menschen kein Fell mehr (Stimme 4)
- 2027-01-02 rueckwaertsrad: Warum drehen sich Räder im Film rückwärts? 24 Bilder pro Sekunde, Live-Versuch im Video (Stimme 2)
