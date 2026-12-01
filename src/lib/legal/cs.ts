import { OPERATOR_ADDRESS, PRIVACY_EMAIL, PRIVACY_POLICY_VERSION } from './types';
import type { LegalDocument } from './types';

export const privacy: LegalDocument = {
  title: 'Zásady ochrany osobních údajů',
  updated: '24. listopadu 2026',
  intro:
    'Tyto zásady vysvětlují, jaké údaje Express Travel zpracovává, když používáte web, k čemu jsou potřeba, jaká právní základa se použijí a jak uplatnit svá práva. Pro návštěvníky z Evropského hospodářského prostoru (EHP) se použije nařízení GDPR a vnitrostátní předpisy.',
  sections: [
    {
      title: '1. Provozovatel (správce údajů) a kontaktní údaje',
      paragraphs: [
        `Provozovatelem webu je Express Travel. Adres pro doručování: ${OPERATOR_ADDRESS}.`,
        `Dotazy týkající se zpracování osobních údajů a uplatnění práv: ${PRIVACY_EMAIL}.`,
      ],
    },
    {
      title: '2. Jaké údaje zpracováváme a odkud pocházejí',
      bullets: [
        'Jméno, telefonní číslo, emailová adresa, text zprávy a vybraná nemovitost — z formulářů poptávky, které vyplňujete dobrovolně.',
        'Verze zásad a datum a čas udělení souhlasu — zaznamenávají se při odeslání formuláře, aby bylo vaše rozhodnutí prokazatelné.',
        'Vaše volba týkající se nepovinného externího obsahu — ukládá se do localStorage prohlížeče spolu s verzí zásad pro cookies a datem změny.',
        'IP adresa a technické údaje požadavku — server je zpracovává dočasně za účelem omezení četnosti požadavků a ochrany před automatizovaným spamem. Nezapisují se do souboru s poptávkami.',
        'Technický token administrátorské relace — ukládá se do sessionStorage pouze po přihlášení administrátora.',
        'Pokud povolíte vložení mapy OpenStreetMap, váš prohlížeč kontaktuje tohoto nezávislého poskytovatele. Poskytovatel může zpracovávat IP adresu, údaje o požadavku a vlastní cookies podle svých pravidel.',
      ],
    },
    {
      title: '3. Účely a právní základ',
      bullets: [
        'Vyřízení vaší poptávky a komunikace ohledně zvolené služby — váš souhlas, čl. 6 odst. 1 písm. a GDPR.',
        'Ochrana formulářů a administrátorské sekce proti zneužití — oprávněné zájmy provozovatele, čl. 6 odst. 1 písm. f GDPR.',
        'Uchování dokladu o volbě cookies a externího obsahu — plnění požadavků nařízení GDPR a předpisů o elektronickém soukromí.',
        'Tyto údaje nepoužíváme pro reklamní zasílání, profilování ani pro zpřístupnění developerům bez samostatného zákonného základu.',
      ],
    },
    {
      title: '4. Povinnost poskytovat údaje',
      paragraphs: [
        'Pro odeslání poptávky jsou povinné jméno, telefon a souhlas se zpracováním. Email, zpráva a výběr nemovitosti jsou nepovinné. Bez povinných údajů nelze vaši žádost vyřídit.',
        'Katalog můžete procházet i bez odeslání formuláře. Odmítnutí nepovinné mapy vám nebrání v zobrazení popisů, fotografií, půdorysů a kontaktních údajů.',
      ],
    },
    {
      title: '5. Příjemci údajů',
      bullets: [
        'Pověření administrátoři Express Travel, kteří zobrazují a mažou poptávky přes chráněnou sekci webu.',
        'Poskytovatelé infrastruktury, kteří požadavky zpracovávají výhradně pro provoz a ochranu webu. Konkrétní poskytovatele a smluvní podmínky musí provozovatel evidovat ve vnitřním seznamu.',
        'OpenStreetMap — pouze pokud povolíte načtení interaktivní mapy.',
        'Veřejné orgány — tam, kde je zpřístupnění údajů uloženo zákonem.',
      ],
    },
    {
      title: '6. Přenosy mimo Evropský hospodářský prostor (EHP)',
      paragraphs: [
        'Kód webu nenastavuje přímý export vašich údajů mimo EHP. Požadavky na poskytovatele infrastruktury a načtení vložené mapy OpenStreetMap mohou znamenat zpracování v jiných zemích; místo zpracování a příslušné záruky určuje dotyčný poskytovatel.',
        'Provozovatel musí takové přenosy před použitím zkontrolovat a dokumentovat, pokud směřují mimo EHP.',
      ],
    },
    {
      title: '7. Doba uchování údajů a kritéria',
      bullets: [
        'Poptávky se uchovávají, dokud jsou potřebné k vyřízení žádosti a s ní související komunikaci. Po dosažení tohoto účelu jsou vymazány, pokud zákon nebo jiná právní povinnost nevyžadují další uchování. Omezení počtu záznamů samo o sobě není dobou uchování.',
        'Záznam o volbě cookies setrvává v prohlížeči až do změny nastavení nebo vymazání úložiště prohlížeče.',
        'Administrátorský token platí do odhlášení, zavření karty nebo vypršení serverové relace; výchozí serverová relace je 12 hodin.',
        'Počítadla četnosti požadavků se nacházejí v operační paměti serveru a odstraňují se nejpozději jednu hodinu po poslední aktivitě příslušného klíče.',
      ],
    },
    {
      title: '8. Bezpečnost údajů',
      paragraphs: [
        'Přístup k poptávkám je chráněn administrátorským heslem a ověřovaným tokenem relace. Poptávky se uchovávají v souborovém úložišti serveru, nikoli v localStorage návštěvníka. Formuláře obsahují serverové kontroly povinných polí a omezení četnosti odesílání.',
        'Web musí být používán přes HTTPS, aby byla data chráněna při přenosu. Do formulářů neuvádějte údaje, které nejsou nutné pro vyřízení vaší žádosti.',
      ],
    },
    {
      title: '9. Vaše práva',
      bullets: [
        'Mít přístup ke svým osobním údajům a k informacím o jejich zpracování.',
        'Požadovat opravu nesprávných nebo neúplných údajů.',
        'Požadovat výmaz údajů, neexistuje-li zákonný základ pro jejich další uchování.',
        'Požadovat omezení zpracování v případech stanovených nařízením GDPR.',
        'Získat vámi poskytnuté údaje v přenositelném, strojově čitelném formátu, kde je to použitelné.',
        'Podat námitku proti zpracování založenému na oprávněných zájmech.',
        'Odvolat souhlas kdykoli; odvolání souhlasu nemá vliv na zákonnost zpracování provedeného před jeho odvoláním.',
        'Podat podnět dozorovému orgánu, kterým je v České republice Úřad pro ochranu osobních údajů, a to v zemi vašeho obvyklého pobytu, místa práce nebo místa předpokládaného porušení.',
      ],
    },
    {
      title: '10. Jak podat žádost',
      paragraphs: [
        'Použijte formulář pro uplatnění práv na webu, nebo napište na uvedenou adresu provozovatele. Aby nedošlo k zpřístupnění údajů jiné osobě, můžeme po vás požadovat ověření totožnosti a údaje potřebné k dohledání vašich dat.',
        'Odpověď se obvykle poskytuje do jednoho měsíce od přijetí žádosti. V případech to dovolujících nařízením GDPR může být tato lhůta prodloužena ještě o dva měsíce, o čemž budete informováni.',
      ],
    },
    {
      title: '11. Automatizované rozhodování',
      paragraphs: [
        'Web nepřijímá automatizovaná rozhodování s právními nebo jim podobnými významnými následky a neprovádí profilování návštěvníků.',
      ],
    },
    {
      title: '12. Změny zásad',
      paragraphs: [
        `Aktuální verze zásad: ${PRIVACY_POLICY_VERSION}. Pokud se objeví nové účely zpracování nebo kategorie nepovinných technologií, dokumenty aktualizujeme a tam, kde je to třeba, nejprve vyžádáme nový souhlas.`,
      ],
    },
  ],
};

export const cookie: LegalDocument = {
  title: 'Zásady používání souborů cookie a lokálního úložiště',
  updated: '24. listopadu 2026',
  intro:
    'Web používá lokální úložiště prohlížeče k uložení vaší volby a k udržení chráněné administrátorské relace. Web neobsahuje reklamní pixely, webovou analytiku ani marketingové cookies.',
  sections: [
    {
      title: '1. Čím se tyto zásady zabývají',
      paragraphs: [
        'Cookies jsou malé soubory, které v prohlížeči může uložit web nebo externí poskytovatel. localStorage a sessionStorage jsou další mechanismy úložiště prohlížeče. Externí mapa je samostatná technologie: načítá obsah ze serverů OpenStreetMap a může používat jejich vlastní cookies nebo úložiště.',
        'Nutné technologie podporují zvolenou funkci. Nepovinné technologie se nenačítají a neukládají, dokud nedáte samostatný souhlas.',
      ],
    },
    {
      title: '2. Kategorie',
      bullets: [
        'Nutné: záznam vaší volby, jazyk rozhraní, omezení četnosti požadavků a administrátorská relace. Ty nelze vypnout a zároveň tyto funkce zachovat.',
        'Funkční externí zdroje: interaktivní mapa OpenStreetMap. Tuto kategorii můžete povolit nebo odmítnout.',
        'Analytika a marketing: zatím se nepoužívají. Pokud budou zavedeny, zásady a tabulka budou aktualizovány před jejich aktivací a pro nepovinné technologie bude vyžádán souhlas.',
      ],
    },
    {
      title: '3. Jak funguje souhlas',
      paragraphs: [
        'Nepovinná mapa se před vaším prvním rozhodnutím nenačítá. „Přijmout vše“ povolí funkční kategorii; „Odmítnout vše“ ji nechá vypnutou. V nastavení můžete zvolit kategorie samostatně a své rozhodnutí uložit.',
        'Do klíče cookie-consent v localStorage ukládáme verzi zásad, datum a čas rozhodnutí, zvolené kategorie a způsob změny. Stará hodnota „přijato“ bez verze a kategorií se nepovažuje za souhlas s novými technologiemi.',
      ],
    },
    {
      title: '4. Změna nebo odvolání souhlasu',
      paragraphs: [
        'Použijte trvalý odkaz „Nastavení cookies“ v patičce webu. Vypnutí funkční kategorie a uložení nastavení zastaví další načítání mapy. Obsah, který už prohlížeč stáhl, nelze stáhnout zpět, ale další požadavky na poskytovatele se zastaví.',
        'Údaje o webu můžete také vymazat v nastavení prohlížeče. Banner se poté zobrazí znovu a nepovinné technologie zůstanou vypnuté, dokud nebude učiněno nové rozhodnutí.',
      ],
    },
    {
      title: '5. Externí mapa',
      paragraphs: [
        'Mapa je vkládána z openstreetmap.org. Express Travel neřídí cookies ani zpracování údajů tohoto poskytovatele. Před povolením mapy zvažte pravidla OpenStreetMap; její odmítnutí neomezuje přístup k ostatním informacím o nemovitosti.',
      ],
    },
    {
      title: '6. Aktualizace',
      paragraphs: [
        'Pokud se soubor technologií změní, aktualizujeme tabulku a verzi zásad. Souhlas s novými nepovinnými kategoriemi bude vyžádán před jejich aktivací.',
      ],
    },
  ],
};
