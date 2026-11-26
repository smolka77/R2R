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
| `src/pages/` | Strony: `/`, `/o-nas/`, `/oferta/` + osobna strona każdej usługi (`/oferta/<usługa>/`), `/realizacje/`, `/warto-wiedziec/` (+ artykuły), `/kontakt/`, `/polityka-prywatnosci/`, 404, `sitemap.xml` |
| `src/data/services-content.ts` | Treści i SEO stron usług (nagłówki, tytuły, opisy, FAQ, powiązane realizacje) |
| `src/content/articles/` | Artykuły „Warto wiedzieć” (Markdown) |
| `src/data/site.ts` | **Dane firmy i treści** – kontakt, usługi, statystyki, realizacje z Instagrama |
| `src/data/gallery.json` | Opisy i kategorie zdjęć z galerii |
| `src/components/`, `src/layouts/` | Komponenty (hero z wideo, karty rolek, statystyki, lightbox …) |
| `src/styles/global.css` | System wizualny – opis w [`docs/DESIGN.md`](docs/DESIGN.md) |
| `public/media/video/` | Skompresowane filmy (bez dźwięku) i plakaty |
| `public/brand/` | Logo (jasne złoto na ciemne tło, brąz na jasne), favikony, obraz OG |
| `scripts/` | Przetwarzanie mediów, logo, galerii, zrzuty ekranu do QA |
| `media-src/` | Oryginalne materiały (stara strona + Instagram) – duże pliki nie trafiają do repozytorium |

## SEO

- Każda usługa ma własną stronę z unikalnym tytułem, opisem, FAQ i danymi strukturalnymi (`Service`, `FAQPage`).
- Dane strukturalne JSON-LD: firma (`ProfessionalService` z katalogiem usług), `WebSite`, `WebPage`, okruszki (`BreadcrumbList`), artykuły (`Article`), filmy z realizacji (`VideoObject`), `AboutPage`/`Person`.
- `sitemap.xml` (z datą i obrazami), `robots.txt`, kanoniczne adresy, Open Graph i Twitter z obrazkami 1200×630 (`npm run og`), favicon 48 px i manifest.
- `npm run verify` – sprawdzenie typów, budowa, linki/kotwice i audyt SEO (długości tytułów i opisów, duplikaty, h1, tagi, sitemap).
- Po publikacji: dodaj stronę do Google Search Console i zgłoś `https://r2r.com.pl/sitemap.xml`; uzupełnij profil firmy w Google (Google Business Profile) tym samym adresem i telefonem.

## Najczęstsze zmiany

- **Telefon / e-mail / adres** – `src/data/site.ts` → `company`.
- **Nowa realizacja z Instagrama** – pobierz rolkę do `media-src/instagram/`, dopisz ją w `REELS` w
  `scripts/process-media.mjs`, uruchom `npm run media`, a potem dodaj wpis do `projects` w `src/data/site.ts`
  (z datą posta `posted` i długością filmu `duration` – trafiają do danych strukturalnych wideo).
- **Formularz kontaktowy** – domyślnie otwiera program pocztowy z gotową wiadomością. Aby wysyłał wiadomości
  bezpośrednio, ustaw `company.formEndpoint` (np. adres formularza Formspree/Basin lub własny skrypt PHP).

## Do potwierdzenia przez R2R

- Polityka prywatności to szablon – do weryfikacji.
- Liczby w pasku statystyk pochodzą ze starej strony (pokazane jako progi „+”).
- Filmy z Instagrama są wyciszone (muzyka z biblioteki Instagrama jest licencjonowana tylko dla IG);
  pełne wersje z dźwiękiem są podlinkowane do profilu.
- Z Instagrama bez logowania widoczne było 12 z 30 postów – kolejne można dodać tak, jak opisano wyżej.
