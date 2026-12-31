// Alle Wörter der Startseite auf Deutsch, frisch geschrieben und nicht übersetzt. Gleiche Form wie en.ts.
// Die App selbst ist auf Englisch, darum bleiben ihre eigenen Wörter in den Bildern englisch.
import type { Copy } from './types';

export const de: Copy = {
  lang: 'de',
  home: '/de',
  title: 'SpeakQuick: Diktiersoftware für Windows und Mac',
  description: 'Halte zwei Tasten, sprich, und deine Worte stehen am Cursor. Deine Stimme bleibt auf deinem Computer. 14 Tage kostenlos, danach einmalig 38 €.',
  nav: { how: 'So geht’s', privacy: 'Datenschutz', price: 'Preis', questions: 'Fragen', blog: 'Blog', download: 'Herunterladen', menu: 'Menü', other: 'English' },
  buttons: { windows: 'Für Windows laden', mac: 'Für Mac laden', phone: 'Schick dir den Link', missing: 'Der Download ist noch nicht fertig', mailSubject: 'SpeakQuick für meinen Computer' },
  bar: { listening: 'Listening', long: { win: '2:14, tap Ctrl + Win to finish', mac: '2:14, tap Fn to finish' } },
  hero: {
    kind: 'Diktiersoftware für Windows und Mac',
    title: ['Sprich, statt', 'zu tippen.'],
    lead: {
      win: 'Halte zwei Tasten, sprich, und deine Worte stehen da, wo dein Cursor ist. In E-Mails, Chats und Dokumenten.',
      mac: 'Halte eine Taste, sprich, und deine Worte stehen da, wo dein Cursor ist. In E-Mails, Chats und Dokumenten.',
    },
    terms: '14 Tage kostenlos. Danach einmalig 38 €, kein Abo.',
    said: ['„Passt', 'Donnerstag', 'um zehn', 'noch?“'],
    inbox: {
      title: 'Posteingang',
      mails: [['Lena Hoffmann', '21:04', 'Küche am Donnerstag'], ['Druckerei', '19:40', 'Deine Abzüge sind fertig'], ['Jonas', '18:12', 'Schlüssel für die Wohnung'], ['Stadtbücherei', '16:55', 'Zwei Bücher bis Montag'], ['Mira Vogt', '14:20', 'Fotos vom Sonntag']],
    },
    mail: {
      title: 'AW: Küche am Donnerstag', to: 'An',
      text: ['Hallo Lena, danke für die Fotos. Die Regale sehen super aus, nur die Schublade neben dem Ofen klemmt noch ein bisschen.', 'Ich bringe die neuen Griffe mit, lass die alten bitte einfach dran.'],
    },
  },
  said: {
    title: ['Sag ruhig „ähm“.', 'Es steht nicht im Text.'],
    um: { quote: [['„'], ['Ähm', true], [', können wir '], ['äh', true], [' erst um eins essen? Ich bin noch in der Werkstatt.“']], note: 'Das Ähm lässt es weg, die Kommas und Punkte setzt es selbst.' },
    address: { quote: '„Meine Adresse.“', note: 'Speichere, was du ständig tippst. Sag „meine Adresse“, und die ganze Adresse steht da.' },
    language: { quote: '“Could you bring the keys tomorrow?”', quoteLang: 'en', note: 'Es schreibt 78 Sprachen und hört, welche von deinen du gerade sprichst. Du musst nichts umstellen.' },
    chat: { title: 'Mira', them: 'Tisch ist für halb eins reserviert!', you: 'Können wir erst um eins essen? Ich bin noch in der Werkstatt.' },
    form: { title: 'Lieferadresse', name: 'Name', address: 'Adresse', note: 'Hinweis zur Lieferung', noteText: 'Bitte zweimal klingeln.' },
    note: { title: 'Note to Paul', text: ['The cellar is dry again, thank you.', 'Could you bring the keys tomorrow?'] },
  },
  speed: {
    title: ['3× schneller', 'als tippen.'],
    text: 'Die meisten tippen etwa 52 Wörter in der Minute und sprechen etwa 150. Diese Nachricht ist in vier Sekunden gesagt und in zwölf getippt.',
    spoken: 'Gesprochen, nach 4 Sekunden', typed: 'Getippt, nach 4 Sekunden',
    window: 'Team',
    message: 'Ich komme zehn Minuten später, fangt bitte ohne mich an.',
    typedText: 'Ich komme zehn Min',
  },
  long: {
    title: ['Zehn Minuten', 'freihändig.'],
    text: {
      win: 'Für Briefe, Notizen und Reden. Tipp die zwei Tasten zweimal an, lass los und sprich. Am Ende einmal tippen, und der ganze Text steht da.',
      mac: 'Für Briefe, Notizen und Reden. Tipp die Taste zweimal an, lass los und sprich. Am Ende einmal tippen, und der ganze Text steht da.',
    },
    window: 'Rede zu Omas 80. Geburtstag',
    speech: 'Liebe Oma, man hat mir gesagt, ich soll mich kurz fassen. Ich habe mit der Stoppuhr geübt und bin jedes Mal gescheitert. Als ich sieben war, hast du mir beigebracht, wie man Klöße macht. Wie viel Mehl hineinkommt, hast du nie verraten. Du hast gesagt, das sagt mir der Teig schon, und seitdem warte ich darauf, dass ein Teig mit mir spricht. Du hast jedes Bild von mir aufgehoben, sogar das Pferd, das aussah wie ein Tisch. Letzte Woche hing es wieder an deinem Kühlschrank, dreißig Jahre später, neben dem von meiner Tochter. Ihres sieht aus wie ein Pferd. Danke für die Klöße, für den Kühlschrank und dafür, dass du nie gesagt hast, dass es ein Tisch ist.',
  },
  texts: {
    title: ['Text verloren?', 'Einfach suchen.'],
    text: 'SpeakQuick hebt alles auf, was du diktiert hast, und zwar nur auf deinem Computer. Kopier es noch mal, oder lösch es.',
    days: [
      ['Today', [['21:06', 'Ich bringe die neuen Griffe mit, lass die alten bitte dran.', 'Mail'], ['14:31', 'Ich komme zehn Minuten später, fangt bitte ohne mich an.', 'Chat'], ['12:02', 'Können wir erst um eins essen? Ich bin noch in der Werkstatt.', 'Chat'], ['08:15', 'Could you bring the keys tomorrow?', 'Notes']]],
      ['Yesterday', [['17:46', 'Schick mir den Plan bitte vor Freitag.', 'Mail'], ['16:03', 'Wegen des Transporters in der Werkstatt anrufen.', 'Notes'], ['09:20', 'Die Muster sind heute früh angekommen, danke.', 'Mail']]],
    ],
    fix: { note: 'Verbessere einen Namen einmal, ab dann stimmt er immer.' },
  },
  privacy: {
    title: ['Deine Stimme bleibt', 'auf deinem Computer.'],
    text: 'SpeakQuick macht direkt auf deinem Computer aus Sprache Text, auch ohne Internet. Deine Texte bleiben ebenfalls dort, außer du verbindest eine eigene KI, die sie überarbeitet.',
    report: { title: 'Bericht, Woche 52', text: 'Seit neun ist das Internet weg, deshalb kommt das hier etwas später. Die Heizung im zweiten Stock ist fertig, der dritte Stock folgt am Montag.', offline: 'Kein Internet' },
    facts: [
      ['Deine Stimme wird nie gespeichert', 'Aus ihr wird der Text, und dann ist sie weg.'],
      ['Kein Konto', 'Herunterladen und lossprechen. Nicht mal deine E-Mail-Adresse brauchen wir.'],
      ['Etwa einmal im Monat online', 'Um deine Lizenz zu prüfen, und einmal, wenn du eine Sprache hinzufügst. Deine Texte sind nie dabei.'],
    ],
  },
  price: {
    price: '38 €', nothing: '0 €',
    title: 'Einmal. Nicht jeden Monat.',
    text: 'Viele Diktier-Apps kosten um die 15 $ im Monat. SpeakQuick kostet einmal 38 €. Teste es 14 Tage lang ohne Karte. Und wenn du es kaufst und es dir anders überlegst, bekommst du 30 Tage lang dein Geld zurück.',
    receipt: { for: 'Für einen Computer, Windows oder Mac', trial: 'Tag 1 bis 14', app: 'Die App', rest: ['Nächster Monat', 'Der Monat danach', 'Nächstes Jahr', 'Das Jahr danach'], total: 'Zusammen', end: 'Kein Abo.' },
  },
  questions: {
    title: 'Bevor du es herunterlädst',
    list: [
      ['Schreibt es jedes Wort richtig?', 'Nein, und Namen sind am schwersten. Verbessere ein Wort einmal, ab dann stimmt es. Wie gut es dich versteht, hängt von deiner Stimme und deinem Mikrofon ab. Teste es deshalb erst mal 14 Tage.'],
      ['Welchen Computer brauche ich?', 'Einen PC mit Windows 11 oder einen Mac mit Apple-Chip und macOS 13 oder neuer.'],
      ['Welche Sprachen schreibt es?', '78. Deutsch, Englisch, Französisch, Russisch und Ukrainisch sind von Anfang an da, die anderen lädt es, wenn du sie auswählst. Manche machen mehr Fehler als andere, und die App sagt dir, welche. Hört es die falsche Sprache, schreibt ein Klick den Text neu. Die App selbst ist auf Englisch.'],
      ['Was passiert nach den 14 Tagen?', 'Das Diktieren hört auf, bis du die App kaufst. Abgebucht wird nichts, denn nach einer Karte haben wir nie gefragt. Deine Texte sind noch da.'],
      ['Kann ich den Computer wechseln?', 'Ja. Entferne den Schlüssel auf dem alten Computer und gib ihn auf dem neuen ein.'],
      ['Funktioniert die Spracheingabe in jeder App?', 'Es schreibt da, wo dein Cursor ist: in E-Mails, Chats, Dokumenten, im Browser. Nimmt ein Fenster den Text nicht an, ist er schon kopiert und du fügst ihn selbst ein.'],
    ],
  },
  end: {
    title: ['Probier es bei der', 'nächsten E-Mail.'],
    text: { win: 'Zwei Tasten halten, sprechen, loslassen. 14 Tage kostenlos, ohne Karte und ohne Konto.', mac: 'Taste halten, sprechen, loslassen. 14 Tage kostenlos, ohne Karte und ohne Konto.' },
  },
  footer: { privacy: 'Datenschutz', legal: 'Impressum', privacyHref: '/privacy', legalHref: '/de/impressum' },
};
