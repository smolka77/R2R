/**
 * Presentation + SEO content for the offer hub (/oferta/) and the service landing pages
 * (/oferta/<id>/). Facts follow the old r2r.com.pl texts (offer list and articles) and the
 * Instagram captions – see media-src/. Keep in sync with `services` in site.ts.
 */

export type ServiceContent = {
  /** h2 on the hub with one <em> */
  html: string;
  /** h1 on the service page with one <em> */
  h1: string;
  /** eyebrow above the heading */
  kicker: string;
  /** situation in which the service is the right choice (guide cards) */
  when: string;
  /** who the service is for */
  who: string;
  /** richer alt for the large photo (falls back to services[].photoAlt) */
  alt?: string;
  /** reel shown next to the photo on the hub – only where the project matches the service */
  reel?: string;
  /** related realisations on the service page (project slugs whose captions state this kind of work) */
  related: string[];
  article?: { href: string; label: string };
  seo: { title: string; description: string };
};

export const serviceContent: Record<string, ServiceContent> = {
  'nadzor-inwestorski': {
    html: 'Nadzór <em>inwestorski</em>',
    h1: 'Nadzór inwestorski – <em>inspektor nadzoru</em> po Twojej stronie',
    kicker: 'Kontrola budowy',
    when: 'Budujesz i chcesz mieć pewność, że wykonawca trzyma się projektu, umowy i przepisów.',
    who: 'inwestorzy prywatni, deweloperzy, firmy i instytucje publiczne',
    alt: 'Wnętrze hali sportowej z drewnianym parkietem, czerwonymi trybunami i stalową konstrukcją dachu',
    reel: 'hala-kobierzyce',
    related: ['hala-kobierzyce', 'lukasiewicz-port', 'ue-wroclaw'],
    article: { href: '/warto-wiedziec/inspektor-nadzoru/', label: 'Obowiązki inspektora nadzoru' },
    seo: {
      title: 'Nadzór inwestorski i inspektor nadzoru – Wrocław',
      description: 'Inspektor nadzoru inwestorskiego dla Twojej budowy: kontrola jakości robót, odbiory, dziennik budowy i rozliczenia wykonawcy. 6 specjalności, Wrocław i okolice.',
    },
  },
  'inwestorstwo-zastepcze': {
    html: 'Inwestorstwo <em>zastępcze</em>',
    h1: 'Inwestorstwo zastępcze – <em>prowadzimy</em> inwestycję za Ciebie',
    kicker: 'Pełne zastępstwo inwestora',
    when: 'Brakuje Ci czasu lub zespołu, by samodzielnie poprowadzić całą inwestycję.',
    who: 'inwestorzy, którym brakuje czasu lub własnego zespołu – firmy, uczelnie i instytucje publiczne',
    alt: 'Chodnik między białym skrzydłem szkoły z pomarańczowymi oknami a grafitową bryłą hali sportowej',
    reel: 'ue-wroclaw',
    related: ['ue-wroclaw'],
    article: { href: '/warto-wiedziec/inwestor-zastepczy/', label: 'Jak wybrać inwestora zastępczego' },
    seo: {
      title: 'Inwestor zastępczy – inwestorstwo zastępcze, Wrocław',
      description: 'Inwestor zastępczy prowadzi budowę w Twoim imieniu: przetarg i wybór wykonawcy, umowy, koordynacja, rozliczenie i pozwolenie na użytkowanie. R2R, Wrocław.',
    },
  },
  'nadzor-konserwatorski': {
    html: 'Nadzór <em>konserwatorski</em>',
    h1: 'Nadzór konserwatorski – <em>zabytki</em> pod fachową opieką',
    kicker: 'Prace przy zabytkach',
    when: 'Planujesz remont lub prace konserwatorskie przy obiekcie wpisanym do rejestru zabytków.',
    who: 'właściciele i zarządcy obiektów wpisanych do rejestru zabytków – m.in. pałaców, kościołów i zabytkowych gmachów',
    alt: 'Symetryczna fasada odrestaurowanego pałacu z balkonem, cyprysami i ogrodem z żywopłotów',
    reel: 'dominikanie',
    related: ['dominikanie', 'awf-witelona', 'palac-woskowice', 'zus-pretficza', 'woskowice-sklepienie'],
    article: { href: '/warto-wiedziec/nadzor-konserwatorski/', label: 'Wymagania przy zabytkach' },
    seo: {
      title: 'Nadzór konserwatorski przy zabytkach – Wrocław',
      description: 'Nadzór inwestorski przy zabytkach wpisanych do rejestru (art. 37c ustawy o ochronie zabytków): kościoły, pałace i zabytkowe gmachy we Wrocławiu i regionie.',
    },
  },
  'przeglady-okresowe': {
    html: 'Kontrole i przeglądy <em>okresowe</em>',
    h1: 'Kontrole i przeglądy <em>okresowe</em> budynków',
    kicker: 'Obiekty w użytkowaniu',
    when: 'Jako właściciel lub zarządca musisz zlecać obowiązkowe kontrole stanu technicznego budynku.',
    who: 'właściciele i zarządcy budynków mieszkalnych, usługowych i użyteczności publicznej',
    alt: 'Osiedle wielorodzinne z czerwonymi dachami mansardowymi i balkonami, przed budynkami zielony trawnik',
    related: [],
    seo: {
      title: 'Przeglądy okresowe budynków (art. 62) – Wrocław',
      description: 'Roczne i pięcioletnie kontrole stanu technicznego budynków zgodnie z art. 62 Prawa budowlanego, protokoły z zaleceniami i książki obiektów budowlanych.',
    },
  },
  'doradztwo-techniczne': {
    html: 'Doradztwo i obsługa <em>inwestycji</em>',
    h1: 'Doradztwo i obsługa inwestycji – <em>zanim</em> ruszy budowa',
    kicker: 'Przygotowanie inwestycji',
    when: 'Przed startem budowy chcesz sprawdzić dokumentację, budżet i harmonogram.',
    who: 'inwestorzy na etapie planowania i przygotowania inwestycji',
    alt: 'Przestronny salon domu jednorodzinnego z kominkiem obłożonym trawertynem i drewnianymi schodami na antresolę',
    related: [],
    seo: {
      title: 'Doradztwo budowlane i audyt dokumentacji – Wrocław',
      description: 'Audyt dokumentacji projektowej, kosztorysy i wycena prac, harmonogramy rzeczowo-finansowe, umowy o roboty budowlane i doradztwo w doborze technologii.',
    },
  },
};

/**
 * FAQ – based on the articles from the old r2r.com.pl site (+ offer list), worded to match the
 * statutes they cite: Prawo budowlane (art. 19, 25, 26, 62) and the heritage act (art. 36a, 37c).
 * `service` decides on which service page the question (and its FAQPage markup) appears.
 */
export const faq: { q: string; a: string; service: string }[] = [
  {
    service: 'nadzor-inwestorski',
    q: 'Kiedy ustanowienie inspektora nadzoru inwestorskiego jest obowiązkowe?',
    a: 'Inwestor może ustanowić inspektora nadzoru z własnej inicjatywy, ale w części przypadków jest to obowiązkowe. Zgodnie z art. 19 Prawa budowlanego obowiązek może wynikać z przepisów – dla określonych rodzajów obiektów – albo z decyzji o pozwoleniu na budowę, w której nakłada go właściwy organ. Obowiązkowy jest też m.in. przy pracach przy zabytkach wpisanych do rejestru.',
  },
  {
    service: 'nadzor-inwestorski',
    q: 'Czy kierownik budowy może być jednocześnie inspektorem nadzoru?',
    a: 'Nie na tej samej budowie. Choć obaj kontrolują przebieg inwestycji, Prawo budowlane nie pozwala łączyć funkcji inspektora nadzoru inwestorskiego z funkcją kierownika budowy lub kierownika robót. Kierownik budowy kieruje robotami, a inspektor reprezentuje inwestora i je kontroluje – może wydawać kierownikowi polecenia potwierdzone wpisem do dziennika budowy.',
  },
  {
    service: 'nadzor-inwestorski',
    q: 'Jakie uprawnienia ma inspektor nadzoru na budowie?',
    a: 'Prawa inspektora określa art. 26 Prawa budowlanego. Inspektor może wydawać kierownikowi budowy lub kierownikowi robót polecenia potwierdzone wpisem do dziennika budowy – m.in. usunięcia nieprawidłowości lub zagrożeń, wykonania prób i badań czy przedstawienia dokumentów dopuszczających wyroby budowlane do stosowania. Może też żądać poprawienia lub ponownego wykonania wadliwych robót, a także wstrzymania dalszych prac, gdyby ich kontynuacja mogła wywołać zagrożenie albo niedopuszczalną niezgodność z projektem lub pozwoleniem na budowę. Gdy nadzór prowadzi kilku inspektorów różnych specjalności, inwestor wyznacza koordynatora ich czynności.',
  },
  {
    service: 'inwestorstwo-zastepcze',
    q: 'Czym zajmuje się inwestor zastępczy?',
    a: 'Działa w imieniu inwestora przy realizacji inwestycji, a zakres jego zadań określa umowa z inwestorem. Organizuje przetarg i wybór generalnego wykonawcy, przygotowuje dokumentację przetargową i umowę z wykonawcą, a w trakcie budowy pilnuje zgodności prac z projektem, pozwoleniem na budowę i umowami, jakości robót i materiałów, odbiorów, obiegu dokumentów, faktur, harmonogramu płatności i ubezpieczeń. Jego rola kończy się wraz z uzyskaniem pozwolenia na użytkowanie: reprezentuje inwestora w tym postępowaniu przed organami nadzoru budowlanego i uczestniczy w przekazaniu gotowego obiektu.',
  },
  {
    service: 'inwestorstwo-zastepcze',
    q: 'Czym inwestor zastępczy różni się od inspektora nadzoru?',
    a: 'Inspektor nadzoru inwestorskiego jest jednym z uczestników procesu budowlanego wskazanych w Prawie budowlanym, a jego obowiązki określa art. 25: reprezentuje inwestora na budowie, kontroluje zgodność robót z projektem, pozwoleniem na budowę, przepisami i zasadami wiedzy technicznej, sprawdza jakość robót i wyrobów budowlanych, dokonuje odbiorów, a na żądanie inwestora kontroluje też rozliczenia budowy. Inwestor zastępczy działa na podstawie umowy i ma szerszą rolę – prowadzi inwestycję w imieniu inwestora: organizuje wybór wykonawcy, przygotowuje umowy, koordynuje uczestników procesu, rozlicza inwestycję i reprezentuje inwestora w postępowaniu o pozwolenie na użytkowanie. Możemy pełnić każdą z tych funkcji osobno albo obie jednocześnie.',
  },
  {
    service: 'nadzor-konserwatorski',
    q: 'Co obejmuje nadzór konserwatorski przy zabytku?',
    a: 'To szczególna forma nadzoru inwestorskiego przy obiekcie wpisanym do rejestru zabytków. Prace konserwatorskie i restauratorskie, roboty budowlane, a także badania przy takim obiekcie wymagają pozwolenia Wojewódzkiego Konserwatora Zabytków, wydawanego w formie decyzji administracyjnej. Art. 36a ustawy o ochronie zabytków i opiece nad zabytkami zobowiązuje właściciela do zapewnienia, by pracami kierowały osoby spełniające wymagania ustawy, a nadzór inwestorski wykonywała osoba spełniająca wymagania art. 37c. Nadzór obejmuje kontrolę zgodności prac z pozwoleniami konserwatorskimi, uzgodnioną dokumentacją, programem prac konserwatorskich, projektem budowlanym i sztuką konserwatorską.',
  },
  {
    service: 'przeglady-okresowe',
    q: 'Czym są kontrole okresowe obiektów budowlanych?',
    a: 'To kontrole stanu technicznego obiektu w trakcie jego użytkowania, wynikające z art. 62 Prawa budowlanego. Obowiązek ich przeprowadzania spoczywa na właścicielu lub zarządcy. Kontrola co najmniej raz w roku obejmuje m.in. elementy narażone na wpływy atmosferyczne, instalacje gazowe i przewody kominowe, a kontrola co najmniej raz na 5 lat – stan techniczny i przydatność obiektu do użytkowania, jego estetykę oraz instalację elektryczną i piorunochronną. Przeprowadzamy kontrole roczne i pięcioletnie, sporządzamy protokoły z zaleceniami i prowadzimy książki obiektów budowlanych.',
  },
  {
    service: 'doradztwo-techniczne',
    q: 'W czym pomagamy przed rozpoczęciem budowy?',
    a: 'Na etapie przygotowania inwestycji sprawdzamy dokumentację projektową, wyceniamy prace i przygotowujemy kosztorysy, układamy harmonogramy rzeczowo-finansowe, pomagamy w przygotowaniu umów o roboty budowlane i doradzamy w doborze materiałów oraz technologii. Dzięki temu budżet i harmonogram są realne, zanim podpiszesz umowę z wykonawcą.',
  },
];
