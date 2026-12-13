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
  /**
   * Answer-first definition shown in a "W skrócie" box at the top of the service page – 2–3 plain
   * sentences that search engines and AI assistants can quote on their own.
   */
  summary: string;
};

export const serviceContent: Record<string, ServiceContent> = {
  'nadzor-inwestorski': {
    html: 'Nadzór <em>inwestorski</em>',
    h1: 'Nadzór inwestorski we Wrocławiu – <em>inspektor nadzoru</em> po Twojej stronie',
    kicker: 'Kontrola budowy',
    when: 'Budujesz i chcesz mieć pewność, że wykonawca trzyma się projektu, umowy i przepisów.',
    who: 'inwestorzy prywatni, deweloperzy, firmy i instytucje publiczne',
    alt: 'Plac budowy obiektu murowano-żelbetowego – ściany z pustaków, zbrojenie słupów przed betonowaniem i żurawie wieżowe; inspektor nadzoru kontroluje każdy etap',
    reel: 'hala-kobierzyce',
    related: ['hala-kobierzyce', 'lukasiewicz-port', 'ue-wroclaw'],
    article: { href: '/warto-wiedziec/inspektor-nadzoru/', label: 'Obowiązki inspektora nadzoru' },
    seo: {
      title: 'Inspektor nadzoru Wrocław – nadzór inwestorski',
      description: 'Inspektor nadzoru we Wrocławiu i okolicach: kontrola jakości robót, odbiory, dziennik budowy i rozliczenia wykonawcy. Domy, osiedla, hale, obiekty publiczne.',
    },
    summary: 'Nadzór inwestorski to kontrola budowy prowadzona w imieniu inwestora przez inspektora nadzoru z uprawnieniami budowlanymi (art. 25 Prawa budowlanego). Inspektor sprawdza zgodność robót z projektem, pozwoleniem na budowę i przepisami, odbiera roboty zanikające i końcowe oraz kontroluje rozliczenia wykonawcy. R2R – Biuro Obsługi Inwestycji prowadzi nadzór inwestorski we Wrocławiu i na Dolnym Śląsku – przy domach jednorodzinnych, osiedlach, halach, uczelniach i obiektach użyteczności publicznej.',
  },
  'inwestorstwo-zastepcze': {
    html: 'Inwestorstwo <em>zastępcze</em>',
    h1: 'Inwestor zastępczy we Wrocławiu – <em>prowadzimy</em> inwestycję za Ciebie',
    kicker: 'Pełne zastępstwo inwestora',
    when: 'Brakuje Ci czasu lub zespołu, by samodzielnie poprowadzić całą inwestycję.',
    who: 'inwestorzy, którym brakuje czasu lub własnego zespołu – firmy, uczelnie i instytucje publiczne',
    alt: 'Chodnik między białym skrzydłem szkoły z pomarańczowymi oknami a grafitową bryłą hali sportowej',
    reel: 'ue-wroclaw',
    related: ['ue-wroclaw'],
    article: { href: '/warto-wiedziec/inwestor-zastepczy/', label: 'Jak wybrać inwestora zastępczego' },
    seo: {
      title: 'Inwestor zastępczy Wrocław – inwestorstwo zastępcze',
      description: 'Inwestor zastępczy prowadzi budowę w Twoim imieniu: wybór wykonawcy, umowy, koordynacja, rozliczenie i pozwolenie na użytkowanie. Wrocław i Dolny Śląsk.',
    },
    summary: 'Inwestor zastępczy to firma, która na podstawie umowy prowadzi inwestycję w imieniu inwestora – od wyboru generalnego wykonawcy, przez umowy, koordynację budowy i kontrolę kosztów, po rozliczenie i pozwolenie na użytkowanie. R2R – Biuro Obsługi Inwestycji pełni tę rolę dla firm, instytucji publicznych i inwestorów prywatnych we Wrocławiu i na Dolnym Śląsku – m.in. dla Uniwersytetu Ekonomicznego we Wrocławiu.',
  },
  'nadzor-konserwatorski': {
    html: 'Nadzór <em>konserwatorski</em>',
    h1: 'Nadzór konserwatorski przy zabytkach – <em>Wrocław</em> i Dolny Śląsk',
    kicker: 'Prace przy zabytkach',
    when: 'Planujesz remont lub prace konserwatorskie przy obiekcie wpisanym do rejestru zabytków.',
    who: 'właściciele i zarządcy obiektów wpisanych do rejestru zabytków – m.in. pałaców, kościołów i zabytkowych gmachów',
    alt: 'Symetryczna fasada odrestaurowanego pałacu z balkonem, cyprysami i ogrodem z żywopłotów',
    reel: 'dominikanie',
    related: ['dominikanie', 'awf-witelona', 'palac-woskowice', 'zus-pretficza', 'woskowice-sklepienie'],
    article: { href: '/warto-wiedziec/nadzor-konserwatorski/', label: 'Wymagania przy zabytkach' },
    seo: {
      title: 'Nadzór konserwatorski Wrocław – prace przy zabytkach',
      description: 'Nadzór inwestorski przy zabytkach wpisanych do rejestru (art. 37c ustawy o ochronie zabytków): kościoły, pałace i zabytkowe gmachy we Wrocławiu i regionie.',
    },
    summary: 'Nadzór konserwatorski to nadzór inwestorski nad pracami przy zabytku wpisanym do rejestru, który zgodnie z art. 37c ustawy o ochronie zabytków może pełnić tylko osoba z uprawnieniami budowlanymi i co najmniej 18-miesięczną praktyką przy robotach przy zabytkach. R2R – Biuro Obsługi Inwestycji prowadzi taki nadzór m.in. przy kościele św. Wojciecha (Dominikanów) we Wrocławiu, budynku AWF przy ul. Witelona, gmachu ZUS przy ul. Pretficza i pałacu w Woskowicach Małych; Rafał Andrzejczak jest członkiem Stowarzyszenia Konserwatorów Zabytków.',
  },
  'przeglady-okresowe': {
    html: 'Kontrole i przeglądy <em>okresowe</em>',
    h1: 'Przeglądy okresowe budynków – kontrole <em>roczne</em> i pięcioletnie',
    kicker: 'Obiekty w użytkowaniu',
    when: 'Jako właściciel lub zarządca musisz zlecać obowiązkowe kontrole stanu technicznego budynku.',
    who: 'właściciele i zarządcy budynków mieszkalnych, usługowych i użyteczności publicznej',
    alt: 'Osiedle wielorodzinne z czerwonymi dachami mansardowymi i balkonami, przed budynkami zielony trawnik',
    related: [],
    article: { href: '/warto-wiedziec/przeglad-okresowy-budynku/', label: 'Przegląd roczny i pięcioletni – poradnik' },
    seo: {
      title: 'Przegląd budynku Wrocław – kontrole roczne i 5-letnie',
      description: 'Przeglądy roczne i pięcioletnie budynków zgodnie z art. 62 Prawa budowlanego: protokoły z zaleceniami, książki obiektów budowlanych. Wrocław i Dolny Śląsk.',
    },
    summary: 'Przegląd okresowy to obowiązkowa kontrola stanu technicznego budynku w czasie jego użytkowania, wynikająca z art. 62 Prawa budowlanego – co najmniej raz w roku i raz na 5 lat, a przy dużych obiektach dwa razy w roku. Obowiązek spoczywa na właścicielu lub zarządcy. R2R – Biuro Obsługi Inwestycji przeprowadza przeglądy budynków mieszkalnych, usługowych i użyteczności publicznej we Wrocławiu i okolicach, sporządza protokoły z zaleceniami i prowadzi książki obiektów budowlanych.',
  },
  'doradztwo-techniczne': {
    html: 'Doradztwo i obsługa <em>inwestycji</em>',
    h1: 'Doradztwo budowlane i obsługa inwestycji – <em>zanim</em> ruszy budowa',
    kicker: 'Przygotowanie inwestycji',
    when: 'Przed startem budowy chcesz sprawdzić dokumentację, budżet i harmonogram.',
    who: 'inwestorzy na etapie planowania i przygotowania inwestycji',
    alt: 'Zbrojenie stropu z wnękami pod otwory instalacyjne przed betonowaniem – na etapie przygotowania sprawdzamy, czy projekt, kosztorys i harmonogram to uwzględniają',
    related: [],
    seo: {
      title: 'Doradztwo budowlane Wrocław – audyt i kosztorysy',
      description: 'Audyt dokumentacji projektowej, kosztorysy i wycena prac, harmonogramy rzeczowo-finansowe, umowy o roboty budowlane i dobór technologii. Wrocław i Dolny Śląsk.',
    },
    summary: 'Doradztwo budowlane to pomoc inwestorowi na etapie przygotowania budowy: audyt dokumentacji projektowej, kosztorys i wycena robót, harmonogram rzeczowo-finansowy, umowa z wykonawcą oraz dobór materiałów i technologii. Dzięki temu budżet i terminy są realne, zanim zostanie podpisana umowa z wykonawcą. R2R – Biuro Obsługi Inwestycji doradza inwestorom we Wrocławiu i na Dolnym Śląsku.',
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
  {
    service: 'nadzor-inwestorski',
    q: 'Ile kosztuje inspektor nadzoru?',
    a: 'Cena zależy od rodzaju i wielkości obiektu, liczby branż objętych nadzorem, czasu trwania budowy i tego, jak często inspektor ma być na budowie. Wynagrodzenie może mieć formę ryczałtu za całą inwestycję, stawki miesięcznej albo opłaty za poszczególne wizyty i odbiory. Wycenę przygotowujemy indywidualnie – po krótkiej rozmowie i zapoznaniu się z projektem i harmonogramem budowy.',
  },
  {
    service: 'nadzor-inwestorski',
    q: 'Czy przy budowie domu jednorodzinnego potrzebny jest inspektor nadzoru?',
    a: 'Zwykle nie jest obowiązkowy – chyba że organ nałoży taki obowiązek w decyzji o pozwoleniu na budowę. Mimo to wielu inwestorów zatrudnia inspektora, bo najdroższe błędy powstają na etapach, których później nie widać: przy zbrojeniu fundamentów i stropów, izolacjach przeciwwilgociowych, więźbie dachowej czy instalacjach przed zakryciem tynkami. Inspektor sprawdza je przed zakryciem, odbiera roboty i weryfikuje rozliczenia z wykonawcą.',
  },
  {
    service: 'nadzor-inwestorski',
    q: 'Jak często inspektor nadzoru jest na budowie?',
    a: 'Częstotliwość wizyt ustalamy w umowie – zależy od skali inwestycji i tempa prac. Inspektor przyjeżdża zawsze na kluczowe etapy: odbiory robót zanikających i ulegających zakryciu (np. zbrojenia przed betonowaniem), odbiory częściowe i końcowe, próby i rozruchy instalacji. Przy dużych inwestycjach obecność na budowie jest regularna, a inwestor dostaje raporty z postępu prac.',
  },
  {
    service: 'inwestorstwo-zastepcze',
    q: 'Kiedy warto zatrudnić inwestora zastępczego?',
    a: 'Gdy inwestor nie ma czasu, doświadczenia lub własnego działu technicznego, by samodzielnie poprowadzić budowę – np. firma budująca halę lub biurowiec, instytucja publiczna modernizująca budynek albo inwestor prywatny przy dużej inwestycji. Inwestor zastępczy bierze na siebie wybór wykonawcy, umowy, koordynację uczestników budowy, kontrolę kosztów i formalności aż do pozwolenia na użytkowanie.',
  },
  {
    service: 'inwestorstwo-zastepcze',
    q: 'Czy pracujecie jako inwestor zastępczy dla instytucji publicznych?',
    a: 'Tak. Dla Uniwersytetu Ekonomicznego we Wrocławiu pełniliśmy rolę inwestora zastępczego i nadzoru inwestorskiego przy nadbudowie i przebudowie budynku D (sale dydaktyczne, strefa gastronomiczna i strefa studenta), a dla Sieci Badawczej Łukasiewicz – PORT prowadziliśmy nadzór inwestorski przy termomodernizacji i przebudowie budynków.',
  },
  {
    service: 'nadzor-konserwatorski',
    q: 'Kto może pełnić nadzór inwestorski przy zabytku?',
    a: 'Zgodnie z art. 37c ustawy o ochronie zabytków i opiece nad zabytkami nadzór inwestorski przy zabytku wpisanym do rejestru może wykonywać osoba, która ma uprawnienia budowlane w odpowiedniej specjalności i przez co najmniej 18 miesięcy brała udział w robotach budowlanych przy zabytkach nieruchomych wpisanych do rejestru lub inwentarza muzeum. Rafał Andrzejczak spełnia te wymagania i prowadzi m.in. wszystkie inwestycje wrocławskich Dominikanów.',
  },
  {
    service: 'nadzor-konserwatorski',
    q: 'Przy jakich zabytkach prowadziliście nadzór?',
    a: 'Między innymi przy pracach konserwatorskich elewacji gotyckiego kościoła św. Wojciecha (Dominikanów) przy pl. Dominikańskim we Wrocławiu, renowacji historycznego budynku Akademii Wychowania Fizycznego przy ul. Witelona, renowacji elewacji gmachu ZUS przy ul. Pretficza we Wrocławiu oraz renowacji elewacji i sklepień ze sztukaterią w pałacu w Woskowicach Małych.',
  },
  {
    service: 'przeglady-okresowe',
    q: 'Kiedy przegląd budynku trzeba robić dwa razy w roku?',
    a: 'Gdy budynek ma powierzchnię zabudowy powyżej 2000 m² albo inny obiekt budowlany ma powierzchnię dachu powyżej 1000 m². Taką kontrolę przeprowadza się co najmniej dwa razy w roku – w terminach do 31 maja i do 30 listopada (art. 62 ust. 1 pkt 3 Prawa budowlanego). Każda kontrola kończy się protokołem i wpisem do książki obiektu budowlanego.',
  },
  {
    service: 'przeglady-okresowe',
    q: 'Kto może przeprowadzić przegląd pięcioletni budynku?',
    a: 'Osoba z uprawnieniami budowlanymi w odpowiedniej specjalności. Kontrolę instalacji elektrycznych, piorunochronnych i gazowych wykonują osoby z kwalifikacjami wymaganymi przy eksploatacji tych urządzeń. Przeprowadzamy kontrole stanu technicznego budynków i koordynujemy pomiary branżowe, tak aby właściciel dostał komplet protokołów.',
  },
  {
    service: 'doradztwo-techniczne',
    q: 'Po co sprawdzać dokumentację projektową przed budową?',
    a: 'Błędy i braki w projekcie – np. niespójności między branżami, brakujące detale czy nieprecyzyjny opis materiałów – wychodzą zwykle dopiero na budowie, gdy ich poprawienie kosztuje najwięcej i opóźnia prace. Audyt dokumentacji przed wyborem wykonawcy pozwala je usunąć wcześniej, a także przygotować rzetelny przedmiar, kosztorys i umowę z wykonawcą, w której nie ma miejsca na dopłaty za „nieprzewidziane” roboty.',
  },
];

/**
 * General questions shown on the home page (with FAQPage markup). Service-specific questions live in
 * `faq` above – keep the two lists free of duplicates.
 */
export const homeFaq: { q: string; a: string }[] = [
  {
    q: 'Czym zajmuje się R2R – Biuro Obsługi Inwestycji?',
    a: 'R2R – Biuro Obsługi Inwestycji reprezentuje inwestora na budowie. Prowadzimy nadzór inwestorski (inspektor nadzoru), pełnimy funkcję inwestora zastępczego, nadzorujemy prace przy zabytkach, przeprowadzamy przeglądy okresowe budynków i doradzamy na etapie przygotowania inwestycji. Nie jesteśmy wykonawcą – kontrolujemy, czy budowa jest prowadzona zgodnie z projektem, pozwoleniem na budowę, przepisami i budżetem.',
  },
  {
    q: 'Na jakim obszarze działacie?',
    a: 'Biuro mieści się w Kobierzycach (ul. Sportowa 44), tuż przy Wrocławiu. Najczęściej pracujemy we Wrocławiu i w powiecie wrocławskim – m.in. w Kobierzycach, Bielanach Wrocławskich, Siechnicach, Kątach Wrocławskich i Długołęce – ale obsługujemy inwestycje na całym Dolnym Śląsku, a przy obiektach zabytkowych także w województwie opolskim.',
  },
  {
    q: 'Kto prowadzi nadzór i jakie ma uprawnienia?',
    a: 'Nadzór prowadzi mgr inż. Rafał Andrzejczak – inżynier budownictwa z ponad 30-letnim doświadczeniem, z uprawnieniami budowlanymi nr 25/00/DUW (budownictwo ogólne, dodatkowo drogownictwo i mosty). Jest członkiem Dolnośląskiej Okręgowej Izby Inżynierów Budownictwa (nr DOŚ/BO/2477/01), delegatem na Krajowy Zjazd Izby i sędzią Sądu Odpowiedzialności Zawodowej, a dzięki uprawnieniom konserwatorskim prowadzi wszystkie inwestycje wrocławskich Dominikanów.',
  },
  {
    q: 'Dla kogo pracujecie?',
    a: 'Dla inwestorów prywatnych budujących lub remontujących domy, deweloperów i firm (osiedla, hale, obiekty usługowe i przemysłowe), instytucji publicznych – takich jak Uniwersytet Ekonomiczny we Wrocławiu, Akademia Wychowania Fizycznego czy Sieć Badawcza Łukasiewicz – oraz właścicieli zabytków, w tym parafii i zakonów.',
  },
  {
    q: 'Jak wygląda rozpoczęcie współpracy?',
    a: 'Wystarczy zadzwonić pod numer +48 601 752 155, napisać na biuro@r2r.com.pl albo wypełnić formularz kontaktowy. Opisz inwestycję – rodzaj obiektu, lokalizację, etap i planowany termin – i jeśli możesz, prześlij projekt lub pozwolenie na budowę. Doradzimy zakres nadzoru, przygotujemy wycenę i umowę.',
  },
];
