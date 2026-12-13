/**
 * Single source of truth for company data and copy used across pages.
 * Facts come from the old site (r2r.com.pl) and the company's Instagram (@r2r_projekt).
 */

export const company = {
  name: 'R2R – Biuro Obsługi Inwestycji',
  shortName: 'R2R',
  tagline: 'Biuro Obsługi Inwestycji',
  owner: 'Rafał Andrzejczak',
  ownerRole: 'Inżynier, inspektor nadzoru, właściciel R2R – Biura Obsługi Inwestycji',
  phone: '+48 601 752 155',
  phoneHref: 'tel:+48601752155',
  email: 'biuro@r2r.com.pl',
  street: 'ul. Sportowa 44',
  postalCode: '55-040',
  city: 'Kobierzyce',
  region: 'Dolny Śląsk',
  serviceArea: 'Wrocław i Dolny Śląsk',
  /** One-sentence description reused in meta tags, JSON-LD and llms.txt (answer-first, quotable). */
  summary:
    'R2R – Biuro Obsługi Inwestycji to firma inżyniera Rafała Andrzejczaka z Kobierzyc pod Wrocławiem, która od ponad 20 lat reprezentuje inwestorów na budowie: prowadzi nadzór inwestorski (inspektor nadzoru), inwestorstwo zastępcze, nadzór konserwatorski przy zabytkach, przeglądy okresowe budynków i doradztwo budowlane we Wrocławiu i na Dolnym Śląsku.',
  mapsUrl: 'https://www.google.com/maps/search/?api=1&query=ul.+Sportowa+44,+55-040+Kobierzyce',
  mapsEmbed: 'https://www.google.com/maps?q=ul.%20Sportowa%2044%2C%2055-040%20Kobierzyce&z=15&output=embed',
  yearsLabel: 'ponad 20 lat',
  /** Contact form endpoint (e.g. Formspree / Basin / own PHP). Empty = the form opens the visitor's e-mail app. */
  formEndpoint: '',
} as const;

/**
 * Where R2R works – for local SEO copy and JSON-LD areaServed. The office is in Kobierzyce (powiat
 * wrocławski); published realisations are in Wrocław, Kobierzyce and Woskowice Małe (woj. opolskie).
 */
export const serviceArea = {
  core: ['Wrocław', 'Kobierzyce', 'Bielany Wrocławskie', 'Siechnice', 'Kąty Wrocławskie', 'Długołęka', 'Czernica', 'Żórawina', 'Sobótka'],
  region: ['Oława', 'Oleśnica', 'Trzebnica', 'Środa Śląska', 'Oborniki Śląskie', 'Świdnica', 'Strzelin'],
  text: 'Najczęściej pracujemy we Wrocławiu i w powiecie wrocławskim, ale obsługujemy inwestycje na całym Dolnym Śląsku, a przy obiektach zabytkowych także w województwie opolskim.',
} as const;

export const social = {
  instagram: { handle: '@r2r_projekt', url: 'https://www.instagram.com/r2r_projekt/' },
  youtube: { handle: 'R2R – Biuro Obsługi Inwestycji na YouTube', url: 'https://www.youtube.com/channel/UCq-7SJZwEtItBl-pfZmUOfw' },
} as const;

/**
 * Other public profiles of the company (JSON-LD `sameAs` – tells Google they are the same business).
 * Add each URL once the profile exists, e.g. the Google Business Profile link
 * (https://maps.google.com/?cid=…), Facebook, LinkedIn, Panorama Firm, Aleo, PIIB business card.
 */
export const companyProfiles: string[] = [];

export const nav = [
  { href: '/o-nas/', label: 'O nas' },
  { href: '/oferta/', label: 'Oferta' },
  { href: '/realizacje/', label: 'Realizacje' },
  { href: '/warto-wiedziec/', label: 'Warto wiedzieć' },
  { href: '/kontakt/', label: 'Kontakt' },
] as const;

/**
 * Milestones shown as thresholds reached ("1 000+"). Source: counters on the old r2r.com.pl home page
 * (100 000 m² powierzchnia całkowita, 100 000 m budowa dróg, 1 000 000 000 zł wartość inwestycji,
 * 1 000 szt. lokale mieszkalne) and "od ponad 20 lat" from its intro.
 * `value` = number for the count-up animation; `display` overrides the rendered figure.
 */
export const stats: { value: number; display?: string; unit: string; label: string; sr: string }[] = [
  { value: 20, unit: 'lat', label: 'doświadczenia na budowach', sr: 'ponad 20 lat doświadczenia' },
  { value: 1, display: '1 mld', unit: 'zł', label: 'łącznej wartości inwestycji', sr: 'ponad 1 miliard złotych łącznej wartości inwestycji' },
  { value: 100000, unit: 'm²', label: 'powierzchni całkowitej obiektów', sr: 'ponad 100 000 metrów kwadratowych powierzchni całkowitej' },
  { value: 1000, unit: 'lokali', label: 'mieszkalnych w nadzorowanych budynkach', sr: 'ponad 1000 lokali mieszkalnych' },
  { value: 1000, unit: 'km', label: 'budowy dróg', sr: 'ponad 1000 kilometrów budowy dróg' },
];

export type Service = {
  id: string;
  title: string;
  /** Short label for compact navigation (hero strip, in-page nav). */
  nav: string;
  /** Representative photo – path inside src/assets/gallery/ (resolve with galleryImage() from src/lib/images.ts). */
  photo: string;
  photoAlt: string;
  /** One-line footer for cards: legal basis or the stage the service covers. */
  footnote: string;
  short: string;
  lead: string;
  benefit: string;
  icon: 'shield' | 'key' | 'column' | 'clipboard' | 'compass';
  legal?: string;
  scope: string[];
};

export const services: Service[] = [
  {
    id: 'nadzor-inwestorski',
    nav: 'Nadzór inwestorski',
    photo: 'uslugowe/n02.jpg',
    photoAlt: 'Budowa obiektu murowano-żelbetowego – ściany z pustaków, zbrojenie słupów i żurawie wieżowe',
    footnote: 'art. 25 ustawy Prawo budowlane',
    title: 'Nadzór inwestorski',
    short: 'Reprezentujemy inwestora na budowie i pilnujemy, by każdy etap był zgodny z projektem, prawem i sztuką budowlaną.',
    lead: 'Inspektor nadzoru to Twoje oczy i głos na budowie. Kontrolujemy jakość robót i materiałów, dokonujemy odbiorów częściowych i końcowych, weryfikujemy rozliczenia wykonawcy i reagujemy, zanim drobny błąd stanie się kosztowną wadą.',
    benefit: 'Spokój, że budowa idzie zgodnie z planem – technicznie, prawnie i finansowo.',
    icon: 'shield',
    legal: 'art. 25 ustawy Prawo budowlane',
    scope: [
      'kontrola zgodności robót z projektem, pozwoleniem na budowę i przepisami',
      'sprawdzanie jakości robót i wbudowywanych materiałów',
      'odbiory robót zanikających, częściowych i końcowych',
      'wpisy i polecenia w dzienniku budowy',
      'weryfikacja harmonogramów, faktur i kosztorysów wykonawcy',
      'nadzór nad próbami i rozruchami instalacji',
      'raporty dla inwestora z postępu prac',
    ],
  },
  {
    id: 'inwestorstwo-zastepcze',
    nav: 'Inwestorstwo zastępcze',
    photo: 'uslugowe/p34.jpg',
    photoAlt: 'Nowoczesny zespół szkolny – skrzydło dydaktyczne i hala sportowa',
    footnote: 'Od przetargu po pozwolenie na użytkowanie',
    title: 'Inwestorstwo zastępcze',
    short: 'Prowadzimy inwestycję w Twoim imieniu – od wyboru wykonawcy, przez umowy i koordynację, po pozwolenie na użytkowanie.',
    lead: 'Gdy brakuje czasu lub zespołu, przejmujemy rolę inwestora: przygotowujemy przetarg i umowy, wybieramy generalnego wykonawcę, koordynujemy wszystkich uczestników procesu i reprezentujemy Cię przed urzędami.',
    benefit: 'Jeden odpowiedzialny partner zamiast dziesiątek spraw na Twojej głowie.',
    icon: 'key',
    scope: [
      'przygotowanie i prowadzenie postępowania przetargowego',
      'analiza ofert i rekomendacja generalnego wykonawcy',
      'opracowanie umów o roboty budowlane',
      'procedury zarządzania budową i obiegu dokumentów',
      'kontrola płatności, zabezpieczeń i ubezpieczeń',
      'rozliczenie inwestycji i dokumentacja powykonawcza',
      'reprezentacja w postępowaniu o pozwolenie na użytkowanie',
    ],
  },
  {
    id: 'nadzor-konserwatorski',
    nav: 'Nadzór konserwatorski',
    photo: 'zabytkowe/p44.jpg',
    photoAlt: 'Symetryczna fasada odrestaurowanego zabytkowego pałacu z ogrodem',
    footnote: 'art. 37c ustawy o ochronie zabytków',
    title: 'Nadzór konserwatorski',
    short: 'Nadzór nad pracami przy zabytkach – z uprawnieniami wymaganymi ustawą o ochronie zabytków i szacunkiem do historii.',
    lead: 'Prace przy obiektach wpisanych do rejestru zabytków wymagają szczególnej staranności i uprawnień. Kontrolujemy zgodność robót z pozwoleniem konserwatorskim, programem prac i sztuką konserwatorską – tak, by obiekt odzyskał blask i zachował autentyczny charakter.',
    benefit: 'Bezpieczne przejście przez wymagania konserwatora i trwały, autentyczny efekt.',
    icon: 'column',
    legal: 'art. 37c ustawy o ochronie zabytków i opiece nad zabytkami',
    scope: [
      'nadzór nad pracami konserwatorskimi, restauratorskimi i robotami budowlanymi',
      'kontrola zgodności z pozwoleniem Wojewódzkiego Konserwatora Zabytków',
      'weryfikacja programów prac konserwatorskich i dokumentacji',
      'nadzór nad odkrywkami i próbami technologicznymi',
      'dobór i kontrola materiałów (tynki, zaprawy, cegła, detal)',
    ],
  },
  {
    id: 'przeglady-okresowe',
    nav: 'Przeglądy okresowe',
    photo: 'mieszkaniowe/p16.jpg',
    photoAlt: 'Zespół budynków wielorodzinnych z czerwonymi dachami mansardowymi',
    footnote: 'art. 62 ustawy Prawo budowlane',
    title: 'Kontrole i przeglądy okresowe',
    short: 'Roczne i pięcioletnie kontrole stanu technicznego obiektów oraz prowadzenie książek obiektów budowlanych.',
    lead: 'Właściciel i zarządca obiektu ma obowiązek regularnie kontrolować jego stan techniczny. Przeprowadzamy przeglądy okresowe, sporządzamy protokoły z zaleceniami i pomagamy zaplanować niezbędne prace.',
    benefit: 'Bezpieczny obiekt, spełnione obowiązki prawne i jasny plan remontów.',
    icon: 'clipboard',
    legal: 'art. 62 ustawy Prawo budowlane',
    scope: [
      'kontrole roczne i pięcioletnie',
      'protokoły stanu technicznego z zaleceniami',
      'prowadzenie książek obiektów budowlanych',
      'odbiory techniczne',
      'rzeczoznawstwo budowlane',
    ],
  },
  {
    id: 'doradztwo-techniczne',
    nav: 'Doradztwo',
    photo: 'mieszkaniowe/n01.jpg',
    photoAlt: 'Zbrojenie stropu z wnękami pod otwory przed betonowaniem, w tle mury osiedla w budowie i dźwig',
    footnote: 'Przed startem budowy',
    title: 'Doradztwo i obsługa inwestycji',
    short: 'Audyt dokumentacji, kosztorysy, harmonogramy i doradztwo w doborze materiałów i technologii – zanim ruszy budowa.',
    lead: 'Najwięcej można zaoszczędzić na etapie przygotowania. Sprawdzamy dokumentację projektową, wyceniamy prace, układamy harmonogramy rzeczowo-finansowe i doradzamy w wyborze technologii.',
    benefit: 'Realny budżet i harmonogram, mniej niespodzianek w trakcie budowy.',
    icon: 'compass',
    scope: [
      'audyt dokumentacji projektowej',
      'kosztorysowanie i wycena prac budowlanych',
      'harmonogramy rzeczowo-finansowe',
      'doradztwo w zakresie materiałów i technologii',
      'umowy o roboty budowlane',
      'rozliczanie inwestycji',
    ],
  },
];

/** Six specialties of full-scope supervision (old "Oferta" page, art. 25 Prawa budowlanego). */
export const specialties: { name: string; detail: string }[] = [
  { name: 'Konstrukcyjno-budowlana', detail: 'budynki i ich konstrukcja' },
  { name: 'Inżynieryjna drogowa', detail: 'drogi i infrastruktura drogowa' },
  { name: 'Inżynieryjna mostowa', detail: 'obiekty mostowe' },
  { name: 'Inżynieryjna hydrotechniczna', detail: 'obiekty hydrotechniczne' },
  { name: 'Instalacyjna – sanitarna', detail: 'sieci, instalacje i urządzenia wodociągowe, kanalizacyjne, cieplne, wentylacyjne i gazowe' },
  { name: 'Instalacyjna – elektryczna', detail: 'instalacje elektryczne' },
];

/** Types of buildings (old "O firmie" page). */
export const buildingTypes = [
  'budynki użyteczności publicznej',
  'szkoły i przedszkola',
  'budownictwo mieszkaniowe',
  'obiekty usługowe i biurowe',
  'obiekty przemysłowe',
  'obiekty sakralne',
  'obiekty zabytkowe',
  'obiekty sportowe, boiska i place zabaw',
  'obiekty produkcji rolnej',
  'drogi i infrastruktura techniczna',
] as const;

export const audiences = [
  { title: 'Inwestorzy prywatni', text: 'Domy i inwestycje premium – z kontrolą jakości na każdym etapie budowy.' },
  { title: 'Deweloperzy i firmy', text: 'Osiedla, budynki usługowe i przemysłowe – nadzór pełnobranżowy i rozliczenia.' },
  { title: 'Instytucje publiczne', text: 'Uczelnie, szkoły i jednostki badawcze – także w roli inwestora zastępczego.' },
  { title: 'Właściciele zabytków', text: 'Pałace, kościoły i zabytkowe gmachy – nadzór nad pracami konserwatorskimi.' },
] as const;

export const reasons = [
  { title: 'Od analizy do odbioru', text: 'Jeden partner przez cały proces: analizy, projekt, nadzór nad budową, odbiory i oddanie obiektu do użytkowania.' },
  { title: 'Nadzór pełnobranżowy', text: 'Konstrukcja, drogi, mosty, hydrotechnika, instalacje sanitarne i elektryczne – wszystkie branże pod jedną kontrolą.' },
  { title: 'Doświadczenie przy zabytkach', text: 'Kościół św. Wojciecha we Wrocławiu, pałac w Woskowicach Małych, gmach ZUS przy ul. Pretficza – prace, w których liczy się każdy detal.' },
  { title: 'Zaufanie instytucji', text: 'Uniwersytet Ekonomiczny we Wrocławiu powierzył nam rolę inwestora zastępczego, a Sieć Badawcza Łukasiewicz – nadzór inwestorski.' },
  { title: 'Kontrola kosztów', text: 'Zestawiamy wykonane roboty z harmonogramem płatności i kosztorysem wykonawcy – płacisz za to, co zostało odebrane.' },
  { title: 'Wszystko udokumentowane', text: 'Wpisy w dzienniku budowy, raporty dla inwestora, a realizacje – pokazywane publicznie na Instagramie.' },
] as const;

export const process = [
  { step: '01', title: 'Analiza i przygotowanie', text: 'Audyt dokumentacji, budżet, harmonogram i dobór technologii. Ustalamy, co naprawdę trzeba nadzorować.' },
  { step: '02', title: 'Wybór wykonawcy i umowy', text: 'Przetarg lub zapytania ofertowe, analiza ofert, rekomendacja i bezpieczna umowa o roboty budowlane.' },
  { step: '03', title: 'Nadzór na budowie', text: 'Regularna obecność na placu budowy, kontrola jakości, odbiory częściowe, raporty i bieżąca kontrola kosztów.' },
  { step: '04', title: 'Odbiór i rozliczenie', text: 'Odbiory końcowe, próby i rozruchy, dokumentacja powykonawcza i pozwolenie na użytkowanie.' },
] as const;

export const scopeList = [
  'nadzór inwestorski (inspektor nadzoru)',
  'inwestorstwo zastępcze',
  'nadzór konserwatorski',
  'odbiory techniczne',
  'okresowe kontrole techniczne',
  'rzeczoznawstwo budowlane',
  'książki obiektów budowlanych',
  'pełna obsługa inwestycyjna',
  'audyt dokumentacji projektowej',
  'kosztorysowanie i wycena prac',
  'rozliczanie inwestycji',
  'doradztwo w zakresie materiałów i technologii',
  'umowy o roboty budowlane',
  'harmonogramy rzeczowo-finansowe',
  'pozwolenia na użytkowanie',
  'infrastruktura techniczna i drogi',
] as const;

export type ProjectCategory = 'zabytki' | 'publiczne' | 'mieszkaniowe' | 'sport' | 'infrastruktura';
export const projectCategories: { id: ProjectCategory; label: string }[] = [
  { id: 'zabytki', label: 'Zabytki' },
  { id: 'publiczne', label: 'Użyteczność publiczna' },
  { id: 'mieszkaniowe', label: 'Mieszkaniowe' },
  { id: 'sport', label: 'Sport i rekreacja' },
  { id: 'infrastruktura', label: 'Infrastruktura' },
];

/** Projects documented on Instagram – each has a reel in public/media/video/reel-<slug>.mp4 (+ .jpg poster). */
export type Project = {
  slug: string;
  title: string;
  place: string;
  category: ProjectCategory;
  role: string;
  year: number;
  summary: string;
  points?: string[];
  instagram: string;
  featured?: boolean;
  /** Instagram post date (YYYY-MM-DD) – used for VideoObject.uploadDate, not a completion date. */
  posted: string;
  /** Length of the web video in seconds (muted copy in public/media/video). */
  duration: number;
};

export const projects: Project[] = [
  {
    slug: 'dominikanie',
    posted: '2024-12-05',
    duration: 14,
    title: 'Kościół św. Wojciecha (Dominikanów)',
    place: 'pl. Dominikański, Wrocław',
    category: 'zabytki',
    role: 'Nadzór nad pracami konserwatorskimi',
    year: 2024,
    summary: 'Kompleksowe prace konserwatorskie, które przywracają pierwotny blask ceglanym, gotyckim elewacjom kościoła.',
    points: [
      'powstrzymanie destrukcji cegły i zapraw',
      'usunięcie wtórnych spoin cementowych i przywrócenie historycznego charakteru spoin',
      'naprawa gotyckich detali architektonicznych',
      'hydrofobizacja oraz renowacja tynków i fryzów ceramicznych',
    ],
    instagram: 'https://www.instagram.com/reel/DDMzD5CsZZZ/',
    featured: true,
  },
  {
    slug: 'palac-woskowice',
    posted: '2026-03-06',
    duration: 33,
    title: 'Pałac w Woskowicach Małych',
    place: 'Woskowice Małe, Opolszczyzna',
    category: 'zabytki',
    role: 'Nadzór nad renowacją',
    year: 2026,
    summary: 'Renowacja elewacji pałacu we współpracy z KEIM Farby Mineralne – przywrócenie historycznej estetyki i ochrona detalu.',
    points: [
      'przywrócenie historycznej estetyki fasad',
      'zabezpieczenie cennych detali elewacji',
      'starannie dobrane mineralne materiały elewacyjne',
    ],
    instagram: 'https://www.instagram.com/reel/DVi4D_YjNzM/',
    featured: true,
  },
  {
    slug: 'woskowice-sklepienie',
    posted: '2025-08-27',
    duration: 25,
    title: 'Sklepienie ze sztukaterią – pałac w Woskowicach Małych',
    place: 'Woskowice Małe',
    category: 'zabytki',
    role: 'Nadzór nad renowacją',
    year: 2025,
    summary: 'Pod wtórnymi polichromiami odsłonięto oryginalne sklepienie z bogatą sztukaterią – przywrócono mu pierwotną, monochromatyczną formę.',
    instagram: 'https://www.instagram.com/reel/DN3J_WM2Gmp/',
  },
  {
    slug: 'ue-wroclaw',
    posted: '2025-10-11',
    duration: 30,
    title: 'Uniwersytet Ekonomiczny we Wrocławiu – budynek D',
    place: 'Wrocław',
    category: 'publiczne',
    role: 'Inwestor zastępczy i nadzór inwestorski',
    year: 2025,
    summary: 'Nadbudowa i przebudowa budynku D: sale dydaktyczne, strefa gastronomiczna i strefa studenta.',
    instagram: 'https://www.instagram.com/reel/DPqSFOSDP2F/',
    featured: true,
  },
  {
    slug: 'lukasiewicz-port',
    posted: '2025-12-12',
    duration: 29,
    title: 'Sieć Badawcza Łukasiewicz – PORT',
    place: 'ul. Stabłowicka 147, Wrocław',
    category: 'publiczne',
    role: 'Nadzór inwestorski',
    year: 2025,
    summary: 'Termomodernizacja elewacji budynku laboratoryjno-badawczego oraz przebudowa budynku na centrum konferencyjne z zapleczem noclegowym.',
    points: [
      'termomodernizacja elewacji budynku C (etap I)',
      'zmiana sposobu użytkowania budynku nr 2 na centrum konferencyjne',
    ],
    instagram: 'https://www.instagram.com/reel/DSLSLc7jJ9a/',
    featured: true,
  },
  {
    slug: 'awf-witelona',
    posted: '2025-03-07',
    duration: 12,
    title: 'Akademia Wychowania Fizycznego',
    place: 'ul. Witelona, Wrocław',
    category: 'zabytki',
    role: 'Nadzór nad pracami konserwatorskimi',
    year: 2025,
    summary: 'Renowacja historycznego budynku uczelni – obiekt zyskał nowe życie, zachowując swój charakter.',
    instagram: 'https://www.instagram.com/reel/DG53767MY2p/',
  },
  {
    slug: 'zus-pretficza',
    posted: '2025-04-25',
    duration: 25,
    title: 'Gmach ZUS przy ul. Pretficza',
    place: 'Wrocław',
    category: 'zabytki',
    role: 'Nadzór nad renowacją elewacji',
    year: 2025,
    summary: 'Elewacja z lat 20. XX wieku, wzorowana na barokowych klasztorach Śląska – w renowacji liczył się każdy detal.',
    instagram: 'https://www.instagram.com/reel/DI4Fk2VKr6B/',
  },
  {
    slug: 'hala-kobierzyce',
    posted: '2025-11-29',
    duration: 32,
    title: 'Hala sportowa w Kobierzycach',
    place: 'Kobierzyce',
    category: 'sport',
    role: 'Nadzór inwestorski',
    year: 2025,
    summary: 'Budowa nadzorowana od fundamentów, a dziś modernizacja oświetlenia do standardu transmisji telewizyjnych.',
    instagram: 'https://www.instagram.com/reel/DRpbKdkjLZw/',
  },
  {
    slug: 'garaz-premium',
    posted: '2026-07-04',
    duration: 15,
    title: 'Garaż premium',
    place: '',
    category: 'mieszkaniowe',
    role: 'Obiekt premium',
    year: 2026,
    summary: 'Przestronny garaż z najwyższej jakości materiałów: beton architektoniczny, aluminium, szkło i drewno klejone – minimalistyczna, ponadczasowa przestrzeń.',
    instagram: 'https://www.instagram.com/reel/DaYE8eQKbum/',
  },
  {
    slug: 'laki-kwietne',
    posted: '2026-04-18',
    duration: 16,
    title: 'Zieleń w inwestycjach drogowych',
    place: '',
    category: 'infrastruktura',
    role: 'Drogownictwo i zieleń',
    year: 2026,
    summary: 'Kwietne łąki w przestrzeni miejskiej – nowoczesne podejście, w którym infrastruktura drogowa łączy się z naturą, retencją wody i bioróżnorodnością.',
    instagram: 'https://www.instagram.com/reel/DXRv62aDHlM/',
  },
];

/** Named clients and sites from published realisations (for a "trusted by" strip). */
export const notableSites = [
  'Uniwersytet Ekonomiczny we Wrocławiu',
  'Sieć Badawcza Łukasiewicz – PORT',
  'Akademia Wychowania Fizycznego we Wrocławiu',
  'Kościół św. Wojciecha we Wrocławiu',
  'Pałac w Woskowicach Małych',
  'Marina Osobowice',
] as const;

export const founderQuote = {
  lead: 'Inwestycje to nie tylko liczby i dokumenty – to Twój spokój i zaufanie.',
  body: 'Każda inwestycja to czyjś plan na przyszłość, zainwestowany prywatny kapitał czy też rozwój biznesu. Dlatego nadzór to nie tylko „pilnowanie dokumentów” – to gwarancja, że Twój projekt będzie bezpieczny, zgodny z prawem i wykonany z dbałością o każdy detal.',
  author: 'Rafał Andrzejczak',
  role: 'inżynier, właściciel R2R – Biura Obsługi Inwestycji',
} as const;

/**
 * Founder's professional credentials – from his public card in the DOIIB register (dos.piib.org.pl)
 * and his own statements (memberships, the Dominicans). Do not paraphrase the numbers.
 */
export const founderCredentials = {
  title: 'mgr inż.',
  registerUrl: 'https://dos.piib.org.pl/wizytowki/mgr-inz-rafal-andrzejczak',
  mainBranch: 'budownictwo ogólne',
  extraBranches: 'drogowa, mostowa',
  licenceNo: '25/00/DUW',
  licenceKind: 'do kierowania robotami budowlanymi',
  memberNo: 'DOŚ/BO/2477/01',
  bio: 'Inżynier budownictwa z ponad 30-letnim doświadczeniem zawodowym w wykonawstwie, nadzorze inwestorskim oraz kompleksowej obsłudze inwestycji. Specjalista w zakresie konstrukcji budowlanych, budownictwa ogólnego, infrastruktury drogowej, mostowej i hydrotechnicznej, a także realizacji inwestycji w obiektach objętych ochroną konserwatorską. Ekspert i audytor techniczny w zakresie oceny poprawności, kompletności i koordynacji wielobranżowej dokumentacji projektowej oraz kontroli procesów inwestycyjno-budowlanych pod względem technicznym, ekonomicznym i formalnoprawnym.',
  chamber: {
    name: 'Dolnośląska Okręgowa Izba Inżynierów Budownictwa',
    short: 'DOIIB',
    url: 'https://dos.piib.org.pl/',
    statement: 'Jestem członkiem Dolnośląskiej Okręgowej Izby Inżynierów Budownictwa, delegatem na Krajowy Zjazd Izby oraz sędzią Sądu Odpowiedzialności Zawodowej.',
    roles: ['Członek DOIIB', 'Delegat na Krajowy Zjazd Izby', 'Sędzia Sądu Odpowiedzialności Zawodowej'],
  },
  /** Rafał's own statement (Dec 2026). */
  heritageSociety: {
    name: 'Stowarzyszenie Konserwatorów Zabytków',
    short: 'SKZ',
    url: 'https://skz.pl/',
    statement: 'Jestem członkiem Stowarzyszenia Konserwatorów Zabytków.',
  },
  /**
   * Rescue work – Rafał's own statements (active rescuer 2006–2017, incl. building disasters);
   * board membership 2009–2014 confirmed in KRS. Do not name specific rescue operations without a source.
   */
  rescue: {
    group: 'Grupa Ratownictwa Medycznego PCK „Wrocław”',
    association: 'Stowarzyszenie na Rzecz Wspierania Ratownictwa na Dolnym Śląsku',
  },
  dominicans: {
    name: 'Dominikanie we Wrocławiu',
    url: 'https://wroclaw.dominikanie.pl/',
    statement: 'Prowadzę wszystkie inwestycje dla wrocławskich Dominikanów, wykorzystując swoje uprawnienia konserwatorskie.',
  },
} as const;

export const youtubeVideos = [
  { id: '-mw5xeZ8zyg', title: 'R2R – Intro' },
  { id: 'oZT6MgfdXGw', title: 'R2R – Versum' },
  { id: 'VQ-zQVF5bu4', title: 'R2R – Monumentis' },
  { id: 'd418HHlbOEc', title: 'R2R – Tertius' },
] as const;
