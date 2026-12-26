# WissenForFun: Video-Werkzeug

Hochkant-Erklärvideos (1080x1920, 30 fps, etwa 60-75 s) mit deutscher Erzählstimme, Untertiteln, eigener Musik und Geräuschen. Alles selbst gezeichnet.

## Ablauf (im Ordner werkzeug/)
1. `sh setup.sh`
2. Neuer Ordner `folgen/<name>/` mit drei Dateien, Vorlage ist `folgen/gabelapfel/`:
   - `script.json`: Liste aus `[Szene, Satz, Pause danach in s]`. Zahlen und Abkürzungen so schreiben, wie man sie spricht ("Tick Tock", "U S A", "Neunzehnhundertdreiundsiebzig").
   - `scenes.js`: `setup()` lädt timing.json (Pfad anpassen!), ruft `captions(T, [[gesprochen, geschrieben], ...])` auf und füllt `SC` mit `{a: Startzeit, f: Zeichenfunktion(t)}`. `S[i]` ist die Startzeit von Satz i; Bewegungen immer daran festmachen.
   - `sfx.json`: Geräusche. Zeit als Zahl oder "Satznummer+Sekunden".
3. `python3 voice.py <name>` (Stimme und timing.json)
4. `python3 render.py <name> stills 0 3 8 ...` und die Bilder ansehen
5. `python3 render.py <name> video`, dann `python3 mix.py <name>` ergibt `folgen/<name>/fertig.mp4`

## Bausteine in lib.js
tube, ell, rr, pts, fs (Form mit Kontur), text, tag (Schild), arrow, eyes, hand, bein, kaenguru, gabelapfel, frag (Maskottchen Fragezeichen, m=1 Ausrufezeichen), pop/io/out/pr (Bewegung), bg, boden.

## Gestaltung
- Titel als Frage groß im allerersten Bild. Eine Geschichte mit Wendung, am Schluss etwas zum eigenen Leben.
- Kräftige Flächenfarben je Szene, dunkle Kontur. Wichtiges zwischen y=180 und y=1250, Untertitel bei y=1395, darunter nur Fläche (dort liegt die TikTok-Oberfläche).
- Schluss: Maskottchen wird vom ? zum !, dazu "WissenForFun" und "Jeden Tag ein neues Thema".
- Schilder dürfen keine Figuren oder Titel verdecken.

## Schon verwendete Themen
- 2026-12-26 gabelapfel: Bouncy Apple, Federenergie, Kängurus auf dem Laufband (1973), Achillessehne
