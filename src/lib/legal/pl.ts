import { OPERATOR_ADDRESS, PRIVACY_EMAIL, PRIVACY_POLICY_VERSION } from './types';
import type { LegalDocument } from './types';

export const privacy: LegalDocument = {
  title: 'Polityka prywatności',
  updated: '24 listopada 2026',
  intro:
    'Niniejsza polityka wyjaśnia, jakie dane Express Travel przetwarza podczas korzystania ze strony, w jakim celu są one potrzebne, na jakich podstawach prawnych oraz w jaki sposób można realizować swoje prawa. Dla odwiedzających z Europejskiego Obszaru Gospodarczego (EOG) zastosowanie mają Ogólne rozporządzenie o ochronie danych (RODO) oraz przepisy krajowe.',
  sections: [
    {
      title: '1. Administrator i dane kontaktowe',
      paragraphs: [
        `Administratorem strony jest Express Travel. Adres korespondencyjny: ${OPERATOR_ADDRESS}.`,
        `W sprawach przetwarzania danych osobowych oraz realizacji praw: ${PRIVACY_EMAIL}.`,
      ],
    },
    {
      title: '2. Jakie dane przetwarzamy i skąd pochodzą',
      bullets: [
        'Imię i nazwisko, numer telefonu, adres email, treść wiadomości oraz wybrana nieruchomość — z formularzy zapytania, które wypełniają Państwo dobrowolnie.',
        'Wersja polityki oraz data i godzina udzielenia zgody — zapisywane przy wysłaniu formularza, aby udokumentować Państwa decyzję.',
        'Państwa wybór dotyczący opcjonalnych treści zewnętrznych — przechowywany w pamięci localStorage przeglądarki wraz z wersją polityki cookie i datą zmiany.',
        'Adres IP i techniczne informacje o zapytaniu — przetwarzane przejściowo przez serwer w celu ograniczenia częstotliwości zapytań i ochrony przed automatycznym spamem. Nie są zapisywane w pliku zapytań.',
        'Techniczny token sesji administratora — zapisywany w sessionStorage wyłącznie po zalogowaniu administratora.',
        'Jeśli włączą Państwo osadzoną mapę OpenStreetMap, przeglądarka łączy się z tym niezależnym dostawcą. Dostawca może przetwarzać adres IP, informacje o zapytaniu oraz własne cookie zgodnie z własnymi zasadami.',
      ],
    },
    {
      title: '3. Cele i podstawy prawne',
      bullets: [
        'Odpowiedź na Państwa zapytanie i komunikacja w sprawie wybranej usługi — Państwa zgoda, art. 6 ust. 1 lit. a RODO.',
        'Ochrona formularzy i panelu administratora przed nadużyciami — uzasadniony interes administratora, art. 6 ust. 1 lit. f RODO.',
        'Przechowywanie dowodu wyboru cookie i treści zewnętrznych — wymóg zgodności z RODO oraz przepisami o prywatności elektronicznej.',
        'Nie wykorzystujemy tych danych do marketingu bezpośredniego, profilowania ani do przekazywania deweloperom bez odrębnej podstawy prawnej.',
      ],
    },
    {
      title: '4. Czy podanie danych jest obowiązkowe',
      paragraphs: [
        'Do wysłania zapytania wymagane są imię i nazwisko, numer telefonu oraz zgoda na przetwarzanie. Adres email, treść wiadomości i wybór nieruchomości są opcjonalne. Bez wymaganych danych nie będziemy mogli obsłużyć Państwa zgłoszenia.',
        'Z katalogu można korzystać bez wypełniania formularza. Odmowa skorzystania z opcjonalnej mapy nie uniemożliwia przeglądania opisu, zdjęć, rzutów ani danych kontaktowych.',
      ],
    },
    {
      title: '5. Odbiorcy danych',
      bullets: [
        'Upoważnieni administratorzy Express Travel, którzy przeglądają i usuwają zapytania przez chroniony panel strony.',
        'Dostawcy infrastruktury przetwarzający zapytania wyłącznie na potrzeby działania i ochrony strony. Konkretni dostawcy oraz warunki umowne muszą być odnotowane w wewnętrznym rejestrze administratora.',
        'OpenStreetMap — wyłącznie jeśli wyrażą Państwo zgodę na wczytanie mapy interaktywnej.',
        'Organy publiczne — jeżeli ujawnienie danych wymaga prawo.',
      ],
    },
    {
      title: '6. Przekazanie danych poza Europejski Obszar Gospodarczy (EOG)',
      paragraphs: [
        'Kod strony nie konfiguruje samodzielnego eksportu Państwa danych poza EOG. Zapytania do dostawców infrastruktury oraz wczytanie mapy OpenStreetMap mogą oznaczać przetwarzanie w innych krajach; miejsce przetwarzania i stosowane zabezpieczenia określa właściwy dostawca.',
        'Administrator musi zweryfikować i udokumentować takie przekazania przed ich uruchomieniem, jeżeli odbywają się poza EOG.',
      ],
    },
    {
      title: '7. Okresy przechowywania i kryteria',
      bullets: [
        'Zapytania są przechowywane tak długo, jak jest to potrzebne do udzielenia odpowiedzi i prowadzenia związanej z nimi korespondencji. Po osiągnięciu tego celu zostają usunięte, chyba że ustawa lub inny obowiązek prawny nakazuje dalsze przechowywanie. Ograniczenie liczby wpisów samo w sobie nie jest okresem przechowywania.',
        'Wpis o wyborze cookie pozostaje w przeglądarce do zmiany ustawień lub wyczyszczenia pamięci przeglądarki.',
        'Token administratora jest ważny do wylogowania, zamknięcia karty lub upływu sesji po stronie serwera; domyślna sesja serwerowa wynosi 12 godzin.',
        'Liczniki ograniczające częstotliwość zapytań znajdują się w pamięci serwera i są usuwane nie później niż godzinę po ostatniej aktywności dla danego klucza.',
      ],
    },
    {
      title: '8. Bezpieczeństwo danych',
      paragraphs: [
        'Dostęp do zapytań jest chroniony hasłem administratora oraz weryfikowanym tokenem sesji. Zapytania przechowywane są w pamięci plikowej serwera, a nie w localStorage odwiedzającego. Formularze zawierają po stronie serwera kontrolę pól wymaganych oraz limit częstotliwości wysyłania.',
        'Strona powinna być używana przez HTTPS, aby chronić dane w transmisji. Nie należy przesyłać przez formularze informacji, które nie są potrzebne do udzielenia odpowiedzi na Państwa zgłoszenie.',
      ],
    },
    {
      title: '9. Państwa prawa',
      bullets: [
        'Mieć dostęp do swoich danych osobowych oraz do informacji o ich przetwarzaniu.',
        'Żądać sprostowania nieprawidłowych lub niekompletnych danych.',
        'Żądać usunięcia danych (prawo do bycia zapomnianym), jeżeli brak jest podstawy prawnej do dalszego przechowywania.',
        'Żądać ograniczenia przetwarzania w przypadkach przewidzianych w RODO.',
        'Otrzymać przekazane przez Państwa dane w ustrukturyzowanym, machine-readable formacie (przenoszalność danych), gdy ma to zastosowanie.',
        'Wnieść sprzeciw wobec przetwarzania opartego na uzasadnionym interesie.',
        'Cofnąć zgodę w dowolnym momencie; cofnięcie nie wpływa na zgodność z prawem przetwarzania dokonanego przed jego otrzymaniem.',
        'Wnieść skargę do organu nadzorczego w kraju miejsca zamieszkania, pracy lub miejsca domniemanego naruszenia.',
      ],
    },
    {
      title: '10. Składanie wniosku',
      paragraphs: [
        'Prosimy skorzystać z formularza realizacji praw na stronie lub napisać na wskazany adres administratora. Aby zapobiec ujawnieniu danych innej osobie, możemy poprosić o potwierdzenie tożsamości oraz o informacje niezbędne do odnalezienia Państwa danych.',
        'Odpowiedź udzielana jest co do zasady w ciągu jednego miesiąca od otrzymania wniosku. W przypadkach przewidzianych w RODO termin może zostać przedłużony o kolejne dwa miesiące, o czym zostaną Państwo poinformowani.',
      ],
    },
    {
      title: '11. Zautomatyzowane podejmowanie decyzji',
      paragraphs: [
        'Strona nie podejmuje zautomatyzowanych decyzji wywołujących skutki prawne lub podobnie istotne i nie stosuje profilowania odwiedzających.',
      ],
    },
    {
      title: '12. Zmiany polityki',
      paragraphs: [
        `Aktualna wersja polityki: ${PRIVACY_POLICY_VERSION}. Jeżeli pojawią się nowe cele przetwarzania lub nowe kategorie technologii opcjonalnych, zaktualizujemy dokumenty, a gdy będzie to wymagane — najpierw poprosimy o nową zgodę.`,
      ],
    },
  ],
};

export const cookie: LegalDocument = {
  title: 'Polityka cookie i pamięci lokalnej',
  updated: '24 listopada 2026',
  intro:
    'Strona korzysta z pamięci lokalnej przeglądarki, aby zapamiętać Państwa wybór oraz utrzymać chronioną sesję administratora. Na stronie nie ma pikseli reklamowych, narzędzi analityki webowej ani cookie marketingowych.',
  sections: [
    {
      title: '1. Czego dotyczy niniejsza polityka',
      paragraphs: [
        'Cookie to niewielkie pliki, które strona lub zewnętrzny dostawca może zapisać w przeglądarce. localStorage i sessionStorage to inne mechanizmy pamięci przeglądarki. Zewnętrzna mapa jest odrębną technologią: wczytuje treści z serwerów OpenStreetMap i może korzystać z ich własnych cookie lub pamięci.',
        'Technologie niezbędne obsługują wybraną funkcję. Technologie opcjonalne nie są wczytywane ani zapisywane, zanim nie wyrażą Państwo odrębnej zgody.',
      ],
    },
    {
      title: '2. Kategorie',
      bullets: [
        'Niezbędne: zapis Państwa wyboru, język interfejsu, limitowanie częstotliwości zapytań oraz sesja administratora. Nie można ich wyłączyć, zachowując jednocześnie te funkcje.',
        'Funkcjonalne zasoby zewnętrzne: interaktywna mapa OpenStreetMap. Tę kategorię można zaakceptować lub odrzucić.',
        'Analityka i marketing: obecnie nie są stosowane. Jeśli zostaną wdrożone, polityka i tabela zostaną zaktualizowane przed uruchomieniem, a dla technologii opcjonalnych zostanie poproszone o zgodę.',
      ],
    },
    {
      title: '3. Jak działa zgoda',
      paragraphs: [
        'Opcjonalna mapa nie jest wczytywana przed pierwszą decyzją. „Akceptuj wszystkie” włącza kategorię funkcjonalną, „Odrzuć wszystkie” pozostawia ją wyłączoną. Ustawienia pozwalają wybrać kategorie osobno i zapisać decyzję.',
        'Zapisujemy wersję polityki, datę i godzinę decyzji, wybrane kategorie oraz sposób zmiany w kluczu cookie-consent w localStorage. Stara wartość akceptacji bez wersji i kategorii nie stanowi zgody na nowe technologie.',
      ],
    },
    {
      title: '4. Zmiana lub cofnięcie zgody',
      paragraphs: [
        'Prosimy skorzystać z stałego odnośnika „Ustawienia cookie” w stopce strony. Wyłączenie kategorii funkcjonalnej i zapisanie ustawień zatrzymuje kolejne wczytania mapy. Treści już pobrane przez przeglądarkę nie mogą zostać cofnięte, ale dalsze żądania do dostawcy ustają.',
        'Mogą Państwo również usunąć dane strony w ustawieniach przeglądarki. Po tym baner pojawi się ponownie, a technologie opcjonalne pozostaną wyłączone do czasu nowej decyzji.',
      ],
    },
    {
      title: '5. Zewnętrzna mapa',
      paragraphs: [
        'Mapa jest osadzana z openstreetmap.org. Express Travel nie kontroluje cookie ani przetwarzania danych przez tego dostawcę. Przed włączeniem mapy prosimy wziąć pod uwagę zasady OpenStreetMap; odmowa nie ogranicza dostępu do pozostałych informacji o nieruchomości.',
      ],
    },
    {
      title: '6. Aktualizacje',
      paragraphs: [
        'Jeżeli zestaw technologii ulegnie zmianie, zaktualizujemy tabelę i wersję polityki. Zgoda na nowe opcjonalne kategorie zostanie poproszona przed ich aktywacją.',
      ],
    },
  ],
};
