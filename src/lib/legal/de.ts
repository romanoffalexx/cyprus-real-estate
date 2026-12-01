import { OPERATOR_ADDRESS, PRIVACY_EMAIL, PRIVACY_POLICY_VERSION } from './types';
import type { LegalDocument } from './types';

export const privacy: LegalDocument = {
  title: 'Datenschutzerklärung',
  updated: '24. November 2026',
  intro:
    'Diese Erklärung erläutert, welche Daten Express Travel bei der Nutzung der Website verarbeitet, wofür sie erforderlich sind, auf welchen Rechtsgrundlagen die Verarbeitung beruht und wie Sie Ihre Rechte ausüben können. Für Besucher aus dem Europäischen Wirtschaftsraum (EWR) gelten die Datenschutz-Grundverordnung DS-GVO (GDPR) und das nationale Recht.',
  sections: [
    {
      title: '1. Verantwortlicher und Kontaktdaten',
      paragraphs: [
        `Betreiber der Website ist Express Travel. Postalische Anschrift: ${OPERATOR_ADDRESS}.`,
        `Für Fragen zur Verarbeitung personenbezogener Daten und zu Anfragen hinsichtlich Ihrer Rechte: ${PRIVACY_EMAIL}.`,
      ],
    },
    {
      title: '2. Von uns verarbeitete Daten und ihre Herkunft',
      bullets: [
        'Name, Telefonnummer, E-Mail-Adresse, Nachrichtentext und ausgewähltes Objekt – aus Anfrageformularen, die Sie freiwillig ausfüllen.',
        'Version der Datenschutzerklärung sowie Datum und Uhrzeit der Einwilligung – werden beim Absenden eines Formulars gespeichert, um Ihre Entscheidung nachweisen zu können.',
        'Ihre Auswahl bezüglich optionaler externer Inhalte – wird im localStorage des Browsers zusammen mit der Version der Cookie-Richtlinie und dem Datum der Änderung gespeichert.',
        'IP-Adresse und Informationen zur Diensteanfrage – werden vom Server nur vorübergehend verarbeitet, um die Frequenz von Anfragen zu begrenzen und automatisierten Spam zu verhindern. Sie werden nicht in die Datei der Anfragen geschrieben.',
        'Ein technisches Token der Administrationssitzung – wird im sessionStorage nur nach der Anmeldung eines Administrators gespeichert.',
        'Wenn Sie die OpenStreetMap-Einbettung aktivieren, nimmt Ihr Browser Kontakt zu diesem unabhängigen Anbieter auf. Der Anbieter kann IP-Adresse, Anfrageinformationen und eigene Cookies nach seinen eigenen Regeln verarbeiten.',
      ],
    },
    {
      title: '3. Zwecke und Rechtsgrundlagen',
      bullets: [
        'Beantwortung Ihrer Anfrage und Kommunikation über die gewählte Leistung – Ihre Einwilligung, Artikel 6 Absatz 1 Buchstabe a DS-GVO.',
        'Schutz der Formulare und des Administrationsbereichs vor Missbrauch – berechtigte Interessen des Verantwortlichen, Artikel 6 Absatz 1 Buchstabe f DS-GVO.',
        'Aufbewahrung des Nachweises Ihrer Auswahl zu Cookies und externen Inhalten – Einhaltung der DS-GVO und der Anforderungen an den elektronischen Datenschutz.',
        'Wir verwenden diese Daten nicht für Marketingversand, Profiling oder Weitergabe an Projektentwickler ohne eine gesonderte rechtmäßige Grundlage.',
      ],
    },
    {
      title: '4. Erforderlichkeit der Bereitstellung von Daten',
      paragraphs: [
        'Für das Absenden einer Anfrage sind Name, Telefonnummer und Einwilligung erforderlich. E-Mail-Adresse, Nachricht und Objektauswahl sind freiwillig. Ohne die erforderlichen Daten können wir Ihr Anliegen nicht bearbeiten.',
        'Sie können den Katalog durchsuchen, ohne ein Formular abzuschicken. Die Ablehnung der optionalen Karte hindert Sie nicht daran, Beschreibungen, Fotos, Grundrisse und Kontaktinformationen anzusehen.',
      ],
    },
    {
      title: '5. Empfänger',
      bullets: [
        'Autorisierte Administratoren von Express Travel, die Anfragen über den geschützten Bereich der Website sichten und löschen.',
        'Infrastrukturanbieter, die Anfragen ausschließlich für den Betrieb und den Schutz der Website verarbeiten. Der Verantwortliche hat die konkreten Anbieter und die vertraglichen Regelungen intern zu dokumentieren.',
        'OpenStreetMap – nur wenn Sie die interaktive Karte aktiviert haben.',
        'Behörden – soweit eine Offenlegung gesetzlich vorgeschrieben ist.',
      ],
    },
    {
      title: '6. Übermittlungen in Drittläume außerhalb des Europäischen Wirtschaftsraums',
      paragraphs: [
        'Der Code der Website sieht keine eigenständige Exportübermittlung Ihrer Daten außerhalb des EWR vor. Anfragen an Infrastrukturanbieter und das Laden der OpenStreetMap-Einbettung können eine Verarbeitung in anderen Ländern bedeuten; Ort der Verarbeitung und anwendbare Garantien bestimmt der jeweilige Anbieter.',
        'Der Verantwortliche muss solche Übermittlungen prüfen und dokumentieren, bevor er sie nutzt, soweit sie außerhalb des EWR stattfinden.',
      ],
    },
    {
      title: '7. Speicherdauer und Kriterien',
      bullets: [
        'Anfragen werden gespeichert, solange sie zur Beantwortung des Anliegens und zur zugehörigen Kommunikation erforderlich sind. Nach Erreichen dieses Zwecks werden sie gelöscht, sofern nicht das Gesetz oder eine andere rechtliche Verpflichtung weitere Aufbewahrung verlangt. Eine Begrenzung der Anzahl der Datensätze ist keine Speicherdauer.',
        'Der Eintrag über Ihre Cookie-Auswahl verbleibt im Browser, bis die Einstellungen geändert oder der Browserspeicher geleert werden.',
        'Das Administrationstoken gilt bis zur Abmeldung, zum Schließen des Tabs oder zum Ablauf der Serversitzung; die standardmäßige Sitzungsdauer des Servers beträgt 12 Stunden.',
        'Zähler zur Begrenzung der Anfragefrequenz befinden sich im Arbeitsspeicher des Servers und werden spätestens eine Stunde nach der letzten Aktivität zum betreffenden Schlüssel entfernt.',
      ],
    },
    {
      title: '8. Datensicherheit',
      paragraphs: [
        'Der Zugriff auf Anfragen ist durch ein Administrator-Passwort und ein geprüftes Sitzungs-Token geschützt. Anfragen werden im Dateispeicher des Servers aufbewahrt, nicht im localStorage eines Besuchers. Die Formulare enthalten serverseitige Prüfungen der Pflichtfelder und eine Begrenzung der Absendefrequenz.',
        'Die Website muss über HTTPS genutzt werden, um Daten bei der Übertragung zu schützen. Übermitteln Sie über die Formulare keine Angaben, die für die Beantwortung Ihres Anliegens nicht erforderlich sind.',
      ],
    },
    {
      title: '9. Ihre Rechte',
      bullets: [
        'Auskunft über Ihre personenbezogenen Daten und über Informationen zu ihrer Verarbeitung zu verlangen.',
        'Berichtigung unrichtiger oder unvollständiger Daten zu verlangen.',
        'Löschung der Daten zu verlangen, wenn keine rechtmäßige Grundlage für die weitere Speicherung besteht.',
        'Einschränkung der Verarbeitung in den von der DS-GVO vorgesehenen Fällen zu verlangen.',
        'Die von Ihnen bereitgestellten Daten in einem übertragbaren, maschinenlesbaren Format zu erhalten, soweit dies anwendbar ist.',
        'Aus Gründen Ihrer besonderen Situation Widerspruch gegen die Verarbeitung auf Grundlage berechtigter Interessen einzulegen.',
        'Die Einwilligung jederzeit zu widerrufen; der Widerruf berührt die Rechtmäßigkeit der bis dahin erfolgten Verarbeitung nicht.',
        'Beschwerde bei einer Aufsichtsbehörde in dem Mitgliedstaat Ihres Aufenthaltsorts, Ihres Arbeitsplatzes oder des Orts der mutmaßlichen Verletzung zu erheben.',
      ],
    },
    {
      title: '10. Stellung einer Anfrage',
      paragraphs: [
        'Nutzen Sie das Formular zur Ausübung Ihrer Rechte auf der Website oder schreiben Sie dem Verantwortlichen per E-Mail. Um eine Offenlegung gegenüber einer anderen Person zu verhindern, können wir einen Identitätsnachweis und zusätzliche Angaben verlangen, die zur Auffindung Ihrer Daten erforderlich sind.',
        'Eine Antwort wird in der Regel innerhalb eines Monats nach Eingang erteilt. Soweit die DS-GVO dies gestattet, kann die Frist um zwei weitere Monate verlängert werden; Sie werden hierüber informiert.',
      ],
    },
    {
      title: '11. Automatisierte Entscheidungsfindung',
      paragraphs: [
        'Die Website trifft keine automatisierten Entscheidungen mit rechtlicher Wirkung oder ähnlicher erheblicher Wirkung und führt kein Profiling von Besuchern durch.',
      ],
    },
    {
      title: '12. Änderungen dieser Datenschutzerklärung',
      paragraphs: [
        `Aktuelle Version der Datenschutzerklärung: ${PRIVACY_POLICY_VERSION}. Wenn neue Verarbeitungszwecke oder Kategorien optionaler Technologien eingeführt werden, aktualisieren wir zunächst die Dokumente und holen, soweit erforderlich, eine neue Einwilligung ein.`,
      ],
    },
  ],
};

export const cookie: LegalDocument = {
  title: 'Cookie- und Local-Storage-Richtlinie',
  updated: '24. November 2026',
  intro:
    'Die Website nutzt den lokalen Speicher des Browsers, um Ihre Auswahl zu behalten und die geschützte Administrationssitzung aufrechtzuerhalten. Die Website verwendet keine Werbe-Pixel, keine Webanalyse und keine Marketing-Cookies.',
  sections: [
    {
      title: '1. Was diese Richtlinie regelt',
      paragraphs: [
        'Cookies sind kleine Dateien, die eine Website oder ein externer Anbieter im Browser speichern kann. localStorage und sessionStorage sind weitere Speichermechanismen des Browsers. Die externe Karte ist eine eigene Technologie: Sie lädt Inhalte von den Servern von OpenStreetMap und kann deren eigene Cookies oder Speicher nutzen.',
        'Notwendige Technologien unterstützen eine gewählte Funktion. Optionale Technologien werden nicht geladen und nicht gespeichert, bevor Sie eine gesonderte Erlaubnis erteilen.',
      ],
    },
    {
      title: '2. Kategorien',
      bullets: [
        'Notwendig: Speicherung Ihrer Auswahl, Sprache der Oberfläche, Begrenzung der Anfragefrequenz und Administrationssitzung. Diese können nicht deaktiviert werden, ohne zugleich auf diese Funktionen zu verzichten.',
        'Funktionale externe Ressourcen: die interaktive OpenStreetMap-Karte. Sie können diese Kategorie erlauben oder ablehnen.',
        'Analyse und Marketing: derzeit nicht im Einsatz. Falls sie eingeführt werden, werden diese Richtlinie und die Tabelle vor der Aktivierung aktualisiert, und für optionale Technologien wird eine Einwilligung eingeholt.',
      ],
    },
    {
      title: '3. Wie die Einwilligung funktioniert',
      paragraphs: [
        'Die optionale Karte wird vor Ihrer ersten Entscheidung nicht geladen. „Alle akzeptieren“ aktiviert die funktionale Kategorie; „Alle ablehnen“ lässt sie deaktiviert. In den Einstellungen können Sie Kategorien getrennt wählen und Ihre Entscheidung speichern.',
        'Wir speichern Version der Richtlinie, Datum und Uhrzeit der Entscheidung, die gewählten Kategorien und die Art der Änderung im cookie-consent-Schlüssel des localStorage. Ein alter Akzeptiert-Wert ohne Version und Kategorien gilt nicht als Einwilligung in neue Technologien.',
      ],
    },
    {
      title: '4. Änderung oder Widerruf der Einwilligung',
      paragraphs: [
        'Nutzen Sie die ständig verfügbare Links „Cookie-Einstellungen“ im Fußbereich der Website. Wenn Sie die funktionale Kategorie deaktivieren und die Auswahl speichern, werden keine neuen Karteninhalte mehr geladen. Vom Browser bereits heruntergeladene Inhalte können nicht zurückgeholt werden, aber weitere Anfragen an den Anbieter unterbleiben.',
        'Sie können die Websitedaten auch in den Browsereinstellungen löschen. Danach erscheint das Banner erneut, und die optionalen Technologien bleiben bis zu einer neuen Entscheidung deaktiviert.',
      ],
    },
    {
      title: '5. Externe Karte',
      paragraphs: [
        'Die Karte wird von openstreetmap.org eingebettet. Express Travel kontrolliert weder die Cookies noch die Datenverarbeitung dieses Anbieters. Berücksichtigen Sie vor der Aktivierung der Karte die Regeln von OpenStreetMap; die Ablehnung schränkt den Zugang zu den übrigen Objektinformationen nicht ein.',
      ],
    },
    {
      title: '6. Aktualisierungen',
      paragraphs: [
        'Wenn sich der Umfang der Technologien ändert, aktualisieren wir die Tabelle und die Version der Richtlinie. Für neue optionale Kategorien wird vor deren Aktivierung eine Einwilligung eingeholt.',
      ],
    },
  ],
};
