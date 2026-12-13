# SEO – R2R Biuro Obsługi Inwestycji

## 1. Co jest zrobione na stronie (technika)

| Obszar | Stan |
|---|---|
| Lighthouse (telefon, z kompresją gzip) | Wydajność 99–100, Dostępność 100, Dobre praktyki 100, SEO 100 na każdej stronie |
| Szybkość | CSS wbudowany w HTML (bez blokowania renderu); 2 pliki czcionek zamiast 10 (podzbiór z polskimi znakami, 56 KB zamiast ~250 KB); zdjęcia WebP q72; nagłówki podstron z osobnym przycięciem na telefon (poziom/pion) |
| Meta | title ≤ 60 znaków, description 110–160 znaków, canonical, robots z max-image-preview:large, Open Graph + Twitter, geo.region/placename, opcjonalnie weryfikacja Google/Bing |
| Dane strukturalne (JSON-LD) | ProfessionalService (adres, telefon, obszar działania, katalog usług, kontakt, sameAs), Person (uprawnienia, izba), WebSite, WebPage, Service, FAQPage, Article z autorem, BreadcrumbList, VideoObject |
| Mapa strony | /sitemap.xml – wszystkie strony + 83 zdjęcia (Google Grafika) |
| Inne | /robots.txt (wpuszcza Google, Bing i boty AI), /llms.txt (streszczenie dla ChatGPT, Claude, Perplexity), /warto-wiedziec/rss.xml, plik klucza IndexNow |
| Serwer | `deploy/nginx-r2r.com.pl.conf`: https bez www, 301 ze starych adresów WordPressa, 410 dla śmieci WP, cache, gzip, HSTS i inne nagłówki |

## 2. Do zrobienia przy przenosinach na r2r.com.pl

1. Wgrać `dist/` do `/var/www/r2r` i włączyć konfigurację `deploy/nginx-r2r.com.pl.conf` (instrukcja w pliku).
2. Przełączyć DNS r2r.com.pl na VPS i wystawić certyfikat (certbot).
3. **Google Search Console**: dodać domenę (weryfikacja DNS), wysłać `https://r2r.com.pl/sitemap.xml`, sprawdzić „Strony” i „Linki”.
4. **Bing Webmaster Tools**: zaimportować z Search Console (1 klik). Daje też Copilot / ChatGPT search.
5. W GitHubie (Settings → Variables) ustawić `SITE_LIVE=true`. Każde wgranie powiadomi wtedy Bing przez IndexNow.
6. Kopię xtechwork.pl/r2r/ zostawić z `noindex` (już jest) albo wyłączyć, żeby nie dublowała treści.

## 3. Poza stroną – to najmocniej decyduje o pozycji w mapach i wynikach lokalnych

**Kolejność (najtańsze i najskuteczniejsze najpierw):**

1. **Profil Firmy w Google (0 zł)**: kategoria główna np. „Inspektor budowlany” (ang. Building inspector), dodatkowe – pokrewne, które zaproponuje Google. Dodać usługi, obszar działania, zdjęcia z realizacji, link do strony. **Prosić każdego klienta o opinię**, bo to czynnik nr 1 w mapach. Link do profilu wpisać w `companyProfiles` w `src/data/site.ts`.
2. **Wizytówka DOIIB – już jest** (dos.piib.org.pl/wizytowki/mgr-inz-rafal-andrzejczak/), ale w danych kontaktowych pole strony ma wpisane `r2r.com.pl` bez `https://`, więc link prowadzi na stronę błędu 404 na serwerze izby. Poprawić po zalogowaniu na dos.piib.org.pl na `https://r2r.com.pl/`. W opisie „Strona internetowa: https://www.r2r.com.pl/” to zwykły tekst, a nie link; lepiej wpisać `https://r2r.com.pl/` bez www.
3. **Bing Places, Apple Business Connect, Facebook, LinkedIn (0 zł)**: strona firmy na FB i LinkedIn plus profil osobisty Rafała na LinkedIn z R2R jako miejscem pracy.
3a. **e-CRUB (GUNB, 0 zł)**: zgoda na pokazanie danych kontaktowych w rejestrze uprawnień (e-mail do GUNB według instrukcji na e-crub.gunb.gov.pl). Nazwa, adres i telefon dokładnie jak na stronie.
3b. **Bez drugiego adresu we Wrocławiu**: profil Google może mieć tylko adres, pod którym firma faktycznie działa. Mieszkanie bez obsługi klientów grozi zawieszeniem profilu. Zamiast tego obszar obsługi: Wrocław, powiat wrocławski, Dolny Śląsk.
4. **Bezpłatne katalogi (0 zł)**: Panorama Firm, pkt.pl, Aleo, Cylex, firmy.net (dofollow), k-bud.pl, kb.pl, Ekspert Budowlany. Wszędzie **identyczna nazwa, adres i telefon**. Lista 100 katalogów: rewizja.net/e-book/katalogi-nap/.
5. **Linki od klientów i partnerów (0 zł)**: gminy, parafie, uczelnie, generalni wykonawcy, architekci. Prośba o wzmiankę „nadzór inwestorski: R2R – Biuro Obsługi Inwestycji” z linkiem przy opisie inwestycji.
6. **Artykuły eksperckie (ok. 300–900 zł/szt.)** przez WhitePress lub Linkhouse na portalach budowlanych i dolnośląskich: odbiory, przeglądy okresowe, zabytki. Na start wystarczą 2–4.
7. **Opcjonalnie: płatne zlecenia**: Oferteo (od 259 zł/25 pkt), Fixly (od 99 zł brutto/30 pkt). To źródło klientów, nie pozycji.

**Orientacyjne ceny (2025/2026, część to szacunki pośredników – sprawdzić u wydawcy):**

| Kanał | Koszt |
|---|---|
| Google, Bing, Apple, Facebook, LinkedIn, poprawka wizytówki DOIIB | 0 zł |
| Panorama Firm / pkt.pl – wpis podstawowy | 0 zł; pakiety pkt.pl od 181 zł/mies. (niepotrzebne na start) |
| Cylex Premium | 49 zł/mies. (niepotrzebne) |
| k-bud.pl | 0 / 100 / 300 / 500 zł za rok |
| Artykuł sponsorowany – portal budowlany (WhitePress/Linkhouse) | ok. 250–900 zł |
| Artykuł – Gazeta Wrocławska / wroclaw.naszemiasto.pl | ok. 800–1 800 zł |
| PZITB Oddział Wrocław (składka) | ok. 170 zł/rok |
| Oferteo / Fixly (leady) | od 259 zł / od 99 zł brutto za pakiet |

**Czego nie robić:** kupować „pakietów 100 linków”, katalogów-farm ani opinii. Google za to karze. Słowa kluczowe w `<meta name="keywords">` nic nie dają: Google je ignoruje od 2009 r., a Bing traktuje jako sygnał spamu. Frazy pracują w tytułach, nagłówkach, treści, opisach zdjęć i danych strukturalnych, i tam już są.

## 4. Kolejne kroki na stronie (gdy będą dane)

- Opinie klientów (prawdziwe, z imieniem) na stronie, a po zebraniu kilku w Google także w danych strukturalnych.
- Strony lokalne „inspektor nadzoru Oława / Oleśnica / Świdnica” – tylko z unikalną treścią i realizacjami z danego miasta.
- Nowy artykuł w „Warto wiedzieć” co 1–2 miesiące (pytania klientów = frazy z Google).

## Czcionki

`src/assets/fonts/*.woff2` – Montserrat (zmienna, 300–600) i Cormorant Garamond 500 italic, licencja SIL OFL, źródło: github.com/google/fonts. Podzbiór: `fonttools varLib.instancer` + `pyftsubset` z zakresem U+0020-007E, U+00A0-017F i typografią (– „ ” … € →).
