# media-src – oryginalne materiały

Duże pliki (wideo, zdjęcia) nie są w repozytorium (`.gitignore`). Pliki tekstowe są:

- `site/_pages_text.txt` – pełny tekst starej strony r2r.com.pl (z WordPress REST API).
- `site/_gallery_map.tsv` – przypisanie zdjęć do kategorii galerii na starej stronie.
- `site/_catalog.json` – katalog 70 zdjęć: opis, kategoria, ocena jakości 1–5, tekst alternatywny.
- `instagram/POSTS.md` – opisy postów z @r2r_projekt (12 publicznie widocznych z 30).

Skąd pobrano:
- `site/hero-film-poziom.mp4`, `site/hero-film-pion.mp4` – film z drona od R2R (2026), wersja pozioma 1280×720 i pionowa 720×1280; z nich powstaje hero strony głównej (`npm run media`).
- `site/` – https://r2r.com.pl/wp-content/uploads/… (zdjęcia fot. Grzegorz Gołębiowski, logo, film „BUDOWNICTWO”).
- `instagram/` – publiczne posty https://www.instagram.com/r2r_projekt/ (rolki i zdjęcia).
