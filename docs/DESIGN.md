# R2R – system wizualny i zasady budowy stron

Dokument dla osób (i agentów) rozwijających stronę. Strona: **Astro 5** (statyczna), bez frameworka JS.

## Kierunek

- Ciemne, minimalistyczne tło, złote akcenty (logo przekolorowane na jaśniejsze złoto, by było czytelne na ciemnym tle).
- Elegancja i prestiż, ale **najpierw czytelność**: w każdej sekcji od razu wiadomo, czym jest R2R i co oferuje.
- Filmy w tle to element tożsamości – zawsze pod mocnym, ciemnym gradientem, nigdy kosztem czytelności tekstu.
- Instagram (@r2r_projekt) to największy atut – realne realizacje pokazywane w pionowych kartach wideo (reels).

## Typografia

- **Montserrat** (krój logo): 300 do nagłówków, 400 tekst, 500/600 etykiety i przyciski.
- **Cormorant Garamond italic** tylko do wyróżnienia JEDNEGO słowa/frazy w nagłówku: `<h2 class="h2">Obiekty, za które <em>ręczymy</em></h2>`.
- Klasy: `.display` (H1), `.h2`, `.h3`, `.lead`, `.eyebrow` (mała złota etykieta z kreską nad nagłówkiem), `.muted`, `.small`, `.prose` (długi tekst).

## Kolory (CSS custom properties w `src/styles/global.css`)

`--bg`, `--bg-2`, `--surface`, `--surface-2`, `--line`, `--line-strong`, `--text`, `--text-2`, `--text-3`, `--gold`, `--gold-light`, `--gold-dark`, `--gold-grad`, oraz jasna „papierowa” sekcja `.section--ivory` (`--ivory`, `--ink`, `--bronze`) do długiej lektury.

## Layout

- `.container` (1240px), `.container--wide` (1440px – domyślnie dla sekcji), `.container--narrow` (820px – artykuły).
- `.section` (duży pionowy odstęp), `.section--tight`, `.section--alt` (lekko jaśniejsze tło), `.section--bordered` (linia u góry), `.section--ivory`.
- Siatki: `.grid.grid--2|3|4` (responsywne), `.split` (2 kolumny), `.split--5-7`, `.split--7-5`, `.split--top`.
- Nagłówek sekcji: `.section-head` (+ `--center`, `--row` gdy obok jest link „Zobacz wszystko”).

## Komponenty (`src/components/`)

| Komponent | Zastosowanie |
|---|---|
| `PageHero` | Hero podstrony: `eyebrow`, `title` (HTML, `<em>`), `lead`, `video` (`bg-estate`, `bg-school`, `bg-golden`, `bg-street`), `crumbs`, slot na przyciski. |
| `VideoBg` | Wideo w tle (leniwe ładowanie, pauza poza ekranem, `prefers-reduced-motion`). |
| `Stats` | Pasek liczb z „+” (progi osiągnięte) i przypisem. |
| `ReelCard` | Pionowa karta wideo z Instagrama (`slug` z `projects` w `src/data/site.ts`), klik otwiera modal z opisem i linkiem do IG. |
| `CtaBand` | Końcowe wezwanie do kontaktu z wideo w tle – na końcu każdej strony. |
| `Icon` | Ikony liniowe: `arrow`, `arrow-left`, `phone`, `mail`, `pin`, `instagram`, `youtube`, `play`, `pause`, `close`, `shield`, `key`, `column`, `clipboard`, `compass`, `check`, `external`, `clock`, `document`, `users`. |
| `Lightbox` | Galeria: dowolny `<a data-lightbox-item="grupa" href="duze.jpg" data-alt="…" data-caption="…">`. |
| `ArticleCard` | Karta artykułu „Warto wiedzieć” (okładka, kategoria, czas czytania, zajawka); `feature` = szeroki wariant. |

Pomocnik `galleryImage('zabytkowe/p44.jpg')` (`src/lib/images.ts`) zwraca zoptymalizowany obraz z galerii po ścieżce.
Każde wideo w tle ma przycisk pauzy (`VideoBg toggle`), karty rolek odtwarzają lekkie 6-sekundowe podglądy
(`reel-<slug>-preview.mp4`), pełny film tylko w oknie modalnym.

Inne klasy: `.btn.btn--gold|--ghost|--dark|--sm|--block`, `.btn-row`, `.link-arrow` (+ `.link-arrow--lead` gdy ikona stoi przed tekstem), `.handle` (np. `@r2r_projekt` wewnątrz etykiet pisanych wersalikami), `.card`, `.card--link`, `.card__icon|__title|__text|__footer|__num`, `.stretched-link`, `.tag`, `.tag--solid`, `.dash-list`, `.frame` (zdjęcie ze złotymi narożnikami), `.gold-rule`, `.accordion` (`<details>`), formularze `.form`, `.form-row`, `.field`, `.field--check`, `.form-status`, animacje `.reveal` (+ `.reveal-delay-1..3`).

## Dane (`src/data/`)

- `site.ts` – dane firmy, nawigacja, usługi, statystyki, realizacje (`projects`), proces, powody, cytat założyciela, filmy YouTube.
- `gallery.json` – 51 wyselekcjonowanych zdjęć (kategoria, jakość 1–5, alt). Pliki w `src/assets/gallery/<kategoria>/<id>.jpg` – używać `astro:assets` (`<Image>`, `getImage`).
- Zdjęcia z Instagrama: `src/assets/instagram/` (`rafal-andrzejczak.jpg`, `garaz-1..5.jpg`).
- Wideo: `public/media/video/` – `hero-dron-*.mp4` (hero strony głównej: `-720`/`-1080` poziomo, `-mobile` pionowo na ekranach w pionie do 1100 px), `bg-*.mp4` (+ `.jpg` plakaty), `reel-<slug>.mp4` (+ `.jpg`).

## Zasady treści

1. Język polski, rzeczowo i z klasą. Krótkie akapity, konkret zamiast ogólników.
2. **Nie wymyślamy faktów**: klientów, liczb, certyfikatów, cen, dat, liczebności zespołu. Źródła: stara strona (`media-src/site/_pages_text.txt`), Instagram (`media-src/instagram/POSTS.md`), `src/data/site.ts`.
3. Liczby zawsze jako progi: „1 000+ lokali”, „ponad 20 lat” – nigdy „1000000000 zł”.
4. Każda sekcja ma cel i obraz/wideo lub mocną treść – żadnych pustych kart z jednym zdaniem.
5. Każda strona kończy się `<CtaBand />` (wyjątki: `/kontakt/` – kończy się paskiem Instagrama, polityka prywatności i 404).
6. Linki do formularza mogą wybrać usługę: `/kontakt/?usluga=<id usługi>#formularz`.

## Dostępność i responsywność

- Jeden `<h1>` na stronę, poprawna hierarchia nagłówków, `alt` dla zdjęć (dekoracyjne: `alt=""`).
- Wideo w tle: `aria-hidden`, przycisk pauzy w hero, brak autoplay przy `prefers-reduced-motion`.
- Działa od 360 px szerokości bez poziomego przewijania; cele dotykowe ≥ 44 px.

## Skrypty

- `npm run media` – przetwarza filmy (ffmpeg) z `media-src/` do `public/media/video/`.
- `node scripts/build-brand.mjs` – logo, favikony, obraz OG.
- `node scripts/import-gallery.mjs` – zdjęcia do `src/assets/` + `src/data/gallery.json`.
