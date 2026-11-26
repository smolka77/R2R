# R2R – Biuro Obsługi Inwestycji · nowa strona

Nowa wersja strony [r2r.com.pl](https://r2r.com.pl) – R2R Biuro Obsługi Inwestycji Rafała Andrzejczaka
(nadzór inwestorski, inwestorstwo zastępcze, nadzór konserwatorski, przeglądy okresowe, doradztwo).

Zachowuje charakter starej strony (ciemna, minimalistyczna, złote akcenty, filmy w tle), ale od pierwszego
ekranu jasno komunikuje, czym jest firma, co oferuje i dlaczego warto ją wybrać. Mocno wykorzystuje
materiały z Instagrama [@r2r_projekt](https://www.instagram.com/r2r_projekt/).

## Uruchomienie

Wymagany Node.js 20+.

```bash
npm install
npm run dev       # http://localhost:4321
npm run build     # statyczna strona w dist/
npm run preview   # podgląd zbudowanej wersji
```

Folder `dist/` można wgrać na dowolny hosting (FTP, Netlify, Vercel, Cloudflare Pages, serwer z Apache/Nginx).
Stare adresy WordPressa (`/ofirmie/`, `/galeria/`, `/inspektor-nadzoru/` …) przekierowują na nowe strony.

## Struktura

| Ścieżka | Zawartość |
|---|---|
| `src/pages/` | Strony: `/`, `/o-nas/`, `/oferta/`, `/realizacje/`, `/warto-wiedziec/` (+ artykuły), `/kontakt/`, `/polityka-prywatnosci/`, 404 |
| `src/content/articles/` | Artykuły „Warto wiedzieć” (Markdown) |
| `src/data/site.ts` | **Dane firmy i treści** – kontakt, usługi, statystyki, realizacje z Instagrama |
| `src/data/gallery.json` | Opisy i kategorie zdjęć z galerii |
| `src/components/`, `src/layouts/` | Komponenty (hero z wideo, karty rolek, statystyki, lightbox …) |
| `src/styles/global.css` | System wizualny – opis w [`docs/DESIGN.md`](docs/DESIGN.md) |
| `public/media/video/` | Skompresowane filmy (bez dźwięku) i plakaty |
| `public/brand/` | Logo (jasne złoto na ciemne tło, brąz na jasne), favikony, obraz OG |
| `scripts/` | Przetwarzanie mediów, logo, galerii, zrzuty ekranu do QA |
| `media-src/` | Oryginalne materiały (stara strona + Instagram) – duże pliki nie trafiają do repozytorium |

## Najczęstsze zmiany

- **Telefon / e-mail / adres** – `src/data/site.ts` → `company`.
- **Nowa realizacja z Instagrama** – pobierz rolkę do `media-src/instagram/`, dopisz ją w `REELS` w
  `scripts/process-media.mjs`, uruchom `npm run media`, a potem dodaj wpis do `projects` w `src/data/site.ts`.
- **Formularz kontaktowy** – domyślnie otwiera program pocztowy z gotową wiadomością. Aby wysyłał wiadomości
  bezpośrednio, ustaw `company.formEndpoint` (np. adres formularza Formspree/Basin lub własny skrypt PHP).

## Do potwierdzenia przez R2R

- Polityka prywatności to szablon – do weryfikacji.
- Liczby w pasku statystyk pochodzą ze starej strony (pokazane jako progi „+”).
- Filmy z Instagrama są wyciszone (muzyka z biblioteki Instagrama jest licencjonowana tylko dla IG);
  pełne wersje z dźwiękiem są podlinkowane do profilu.
- Z Instagrama bez logowania widoczne było 12 z 30 postów – kolejne można dodać tak, jak opisano wyżej.
