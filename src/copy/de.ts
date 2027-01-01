// Alle Wörter der Startseite auf Deutsch, frisch geschrieben und nicht übersetzt. Gleiche Form wie en.ts.
// Die App selbst ist auf Englisch, darum bleiben ihre eigenen Wörter in den Bildern englisch.
import type { Copy } from './types';

export const de: Copy = {
  lang: 'de',
  home: '/de',
  title: 'SpeakQuick: Diktiersoftware für Mac und Windows ohne Abo',
  description: 'Sprich, und dein Text steht am Cursor. Deine Stimme bleibt auf deinem Computer. 14 Tage gratis ohne Wortlimit, danach einmalig 38 € zzgl. MwSt.',
  nav: { how: 'So geht’s', privacy: 'Datenschutz', price: 'Preis', questions: 'Fragen', blog: 'Blog', download: 'Gratis testen', menu: 'Menü', other: 'English' },
  buttons: { windows: 'Für Windows laden', windowsSoon: 'Windows: kommt bald', mac: 'Für Mac laden', phone: 'Schick dir den Link', missing: 'Der Download ist noch nicht fertig', mailSubject: 'SpeakQuick für meinen Computer' },
  bar: { listening: 'Listening', long: { win: '2:14, tap Ctrl + Win to finish', mac: '2:14, tap Fn to finish' } },
  hero: {
    kind: 'Offline-Diktiersoftware für Mac und Windows',
    title: ['Diktieren', 'ohne Abo.'],
    lead: {
      win: 'Strg + Win halten, sprechen, loslassen. Dein Text steht da, wo dein Cursor ist, und deine Stimme bleibt auf deinem PC.',
      mac: 'Fn halten, sprechen, loslassen. Dein Text steht da, wo dein Cursor ist, und deine Stimme bleibt auf deinem Mac.',
    },
    terms: '14 Tage gratis, kein Wortlimit, keine Karte. Danach einmalig 38 € zzgl. MwSt.',
    scenes: [
      { title: 'AW: Küche am Donnerstag', said: 'hallo Lena ähm die Regale sehen super aus die neuen Griffe äh bringe ich am Donnerstag mit', text: 'Hallo Lena, die Regale sehen super aus. Die neuen Griffe bringe ich am Donnerstag mit.' },
      { title: 'Samstag', said: 'die Farbe abholen ähm den Installateur zurückrufen und die Pflanzen gießen', text: 'Die Farbe abholen, den Installateur zurückrufen und die Pflanzen gießen.' },
      { title: 'AW: Rechnung für Dezember', said: 'hallo Tom äh anbei die Rechnung danke dass du letztes Mal ähm so schnell bezahlt hast', text: 'Hallo Tom, anbei die Rechnung. Danke, dass du letztes Mal so schnell bezahlt hast.' },
    ],
    pause: 'Animation anhalten', play: 'Animation abspielen',
  },
  said: {
    title: ['Sag ruhig „ähm“.', 'Merkt keiner.'],
    um: { quote: [['„'], ['Ähm', true], [', können wir '], ['äh', true], [' erst um eins essen? Ich bin noch in der Werkstatt.“']], note: 'Punkt und Komma setzt SpeakQuick von selbst.' },
    address: { quote: '„Meine Adresse.“', note: 'Einmal gespeichert, reichen zwei Wörter für die ganze Adresse.' },
    language: { quote: '“Could you bring the keys tomorrow?”', quoteLang: 'en', note: 'Antworte auf Englisch, ohne die Sprache umzustellen.' },
    chat: { title: 'Mira', them: 'Ich hab für halb eins reserviert.', you: 'Können wir erst um eins essen? Ich bin noch in der Werkstatt.' },
    form: { title: 'Lieferadresse', address: 'Adresse' },
    note: { title: 'Note to Paul', text: ['The cellar is dry again, thank you.', 'Could you bring the keys tomorrow?'] },
  },
  speed: {
    title: ['3× schneller', 'als tippen.'],
    text: 'Im Schnitt sprechen wir 150 Wörter in der Minute und tippen 52. Für diese Nachricht heißt das: vier Sekunden statt zwölf.',
    spoken: 'Gesprochen, nach 4 Sekunden', typed: 'Getippt, nach 4 Sekunden',
    window: 'Team',
    message: 'Ich komme zehn Minuten später, fangt bitte ohne mich an.',
    typedText: 'Ich komme zehn Min',
  },
  long: {
    title: ['Beide Hände frei,', 'zehn Minuten lang.'],
    text: {
      win: 'Drück zweimal kurz Strg + Win und sprich einfach drauflos. Noch einmal drücken, und der ganze Text steht da.',
      mac: 'Drück zweimal kurz Fn und sprich einfach drauflos. Noch einmal drücken, und der ganze Text steht da.',
    },
    window: 'Rede zu Omas 80. Geburtstag',
    speech: 'Liebe Oma, man hat mir gesagt, ich soll mich kurz fassen. Ich habe mit der Stoppuhr geübt und bin jedes Mal gescheitert. Als ich sieben war, hast du mir beigebracht, wie man Klöße macht. Wie viel Mehl hineinkommt, hast du nie verraten. Du hast gesagt, das sagt mir der Teig schon, und seitdem warte ich darauf, dass ein Teig mit mir spricht. Du hast jedes Bild von mir aufgehoben, sogar das Pferd, das aussah wie ein Tisch. Letzte Woche hing es wieder an deinem Kühlschrank, dreißig Jahre später, neben dem von meiner Tochter. Ihres sieht aus wie ein Pferd. Danke für die Klöße, für den Kühlschrank und dafür, dass du nie gesagt hast, dass es ein Tisch ist.',
  },
  recordings: {
    title: ['Aufnahme rein.', 'Text raus.'],
    text: 'Zieh eine Sprachmemo, ein Interview oder ein Video hinein. Eine Stunde Sprache ist auf einem M5-Mac in etwa 75 Sekunden transkribiert.',
    formats: 'Egal wie lang, und nie hochgeladen. Den Text speicherst du als Word-Datei oder PDF.',
    files: [['Interview mit Jonas.m4a', 'Ton, 1:02:10'], ['Vorlesung 4.mp3', 'Ton, 1:28:05'], ['Mamas Geburtstag.mov', 'Video, 6:20']],
    window: 'Interview mit Jonas',
    speech: ['Wie bist du zum Bootsbau gekommen? Deine Familie hatte doch eine Bäckerei.', 'Durch Zufall. Ein Kunde brauchte Hilfe mit einem alten Ruderboot, und ich habe gesagt, ich komme mal einen Nachmittag vorbei. Geblieben bin ich den ganzen Sommer.', 'Und die Bäckerei?', 'Die macht jetzt meine Schwester. Um drei Uhr aufstehen konnte sie schon immer besser als ich. Freitags bringe ich noch Brot mit in die Werft, da beschwert sich keiner.'],
  },
  ai: {
    title: ['Verhaspelt?', 'Red einfach weiter.'],
    text: 'Die eingebaute KI streicht Versprecher und übernimmt deine Korrekturen. Du holst sie dir kostenlos mit einem Klick, und sie läuft auf deinem Computer.',
    quote: [['„'], ['Ähm, also', true], [' ich glaub, wir sollten uns am '], ['Dienstag, nein, warte, am', true], [' Mittwoch um drei treffen.“']],
    mail: { title: 'AW: Pläne für die Küche', text: 'Ich glaub, wir sollten uns am Mittwoch um 3 treffen.' },
    chat: { title: 'Mira', them: 'Wann schauen wir uns die Fliesen an?', you: 'Wollen wir uns am Mittwoch um drei treffen?' },
    other: { title: 'Obra de la cocina', text: 'Creo que deberíamos vernos el miércoles a las tres.', lang: 'es' },
    tones: [['Eingebaute KI', 'korrigiert'], ['Mit einer anderen KI', 'locker'], ['Mit einer anderen KI', 'auf Spanisch']],
    note: {
      win: 'Mit einer anderen KI wählst du für jede App den Ton und die Sprache. Ollama und LM Studio sind kostenlos, oder du nimmst dein eigenes Konto bei OpenAI oder Anthropic.',
      mac: 'Mit einer anderen KI wählst du für jede App den Ton und die Sprache. Apple Intelligence (macOS 26), Ollama und LM Studio sind kostenlos, oder du nimmst dein eigenes Konto bei OpenAI oder Anthropic.',
    },
  },
  small: {
    undo: ['Wieder weg', 'Ein Klick nimmt zurück, was du gerade gesagt hast.'],
    quiet: ['Ruhe beim Sprechen', 'Deine Musik verstummt und kommt zurück, wenn du fertig bist.'],
    keys: ['Deine eigenen Tasten', 'Such dir aus, welche du zum Sprechen hältst.'],
    keep: ['Dein Verlauf', 'Behalten, automatisch löschen oder abschalten.'],
    bar: ['Groß, klein oder weg', 'Drei Größen für die Leiste, oder gar keine.'],
  },
  languages: {
    title: ['78 Sprachen.', 'Kein Umschalten.'],
    text: 'Wähle deine Sprachen einmal aus. SpeakQuick erkennt selbst, welche du gerade sprichst.',
    legend: ['Schon dabei', 'Deutsch, Englisch, Französisch, Russisch und Ukrainisch. Die anderen sind je ein kleiner Download.'],
  },
  texts: {
    title: ['Tab zu?', 'Text noch da.'],
    text: 'Durchsuch alles, was du diktiert hast, kopier es und füg es wieder ein. Es liegt auf deinem Computer.',
    days: [
      ['Today', [['21:06', 'Ich bringe die neuen Griffe mit, lass die alten bitte dran.', 'Mail'], ['14:31', 'Ich komme zehn Minuten später, fangt bitte ohne mich an.', 'Chat'], ['12:02', 'Können wir erst um eins essen? Ich bin noch in der Werkstatt.', 'Chat'], ['08:15', 'Could you bring the keys tomorrow?', 'Notes']]],
      ['Yesterday', [['17:46', 'Schick mir den Plan bitte vor Freitag.', 'Mail'], ['16:03', 'Wegen des Transporters in der Werkstatt anrufen.', 'Notes'], ['09:20', 'Die Muster sind heute früh angekommen, danke.', 'Mail']]],
    ],
    fix: { note: 'Korrigier einen Namen einmal, und SpeakQuick merkt ihn sich.' },
  },
  privacy: {
    title: ['Niemand hört mit.', 'Auch wir nicht.'],
    text: 'Aus Sprache wird Text, direkt auf deinem Computer, ohne Cloud und ohne Server. Auch wenn das Internet ausfällt, schreibt es weiter.',
    report: { title: 'Bericht, Woche 52', text: 'Seit neun ist das Internet weg, deshalb kommt das hier etwas später. Die Heizung im zweiten Stock ist fertig, der dritte Stock folgt am Montag.', offline: 'Kein Internet' },
    facts: [
      ['Kein Ton gespeichert', 'Aus deiner Stimme wird Text, und dann ist sie weg.'],
      ['Kein Konto', 'Zum Testen brauchst du nicht mal eine E-Mail-Adresse.'],
      ['Auch deine Texte bleiben da', 'Auf deinem Computer, außer du verbindest eine Online-KI.'],
    ],
  },
  price: {
    price: '38 €', tax: 'zzgl. MwSt.', nothing: '0 €',
    title: 'Einmal. Kein Abo.',
    text: 'Mehrere bekannte Diktier-Apps kosten 144 $ im Jahr. Teste SpeakQuick 14 Tage gratis mit allen Funktionen, ohne Wortlimit und ohne Kreditkarte. Dann entscheidest du.',
    receipt: { for: 'Für einen Computer', trial: 'Tag 1 bis 14', app: 'Die App', rest: ['Nächster Monat', 'Der Monat danach', 'Nächstes Jahr', 'Das Jahr danach'], total: 'Gesamt', end: '30 Tage Geld-zurück-Garantie.' },
  },
  questions: {
    title: 'Kurz gefragt',
    list: [
      ['Was passiert nach den 14 Tagen?', 'Es wird nichts abgebucht, und du musst nichts kündigen. Zum Weiterdiktieren kaufst du die App einmalig. Deine Texte sind so oder so noch da.'],
      ['Funktioniert die Spracheingabe in jeder App?', 'Es schreibt da, wo dein Cursor ist: in E-Mails, Chats, Dokumenten, im Browser. Nimmt ein Fenster den Text nicht an, liegt er zum Einfügen in der Zwischenablage.'],
      ['Läuft es auf meinem Computer?', 'Auf jedem Mac mit Apple-Chip und macOS 13 oder neuer. SpeakQuick für Windows 11 kommt bald. Eine Lizenz gilt für einen Computer, und du kannst sie auf einen neuen übertragen.'],
      ['Welche Sprachen schreibt es?', 'Alle 78 von oben. Die eingebaute KI korrigiert Deutsch, Englisch, Spanisch und Französisch, am besten Englisch. Manche Sprachen sind noch schwächer oder nicht getestet, die App zeigt dir welche. Ihre Menüs sind auf Englisch.'],
      ['Wann brauche ich Internet?', 'Etwa einmal im Monat für die Lizenz, und um eine Sprache oder die eingebaute KI zu laden. Verbindest du eine Online-KI, bekommt sie deinen Text, nie deine Stimme.'],
      ['Welche Dateien kann ich transkribieren?', 'Ton und Video in jeder Länge: M4A, MP3, WAV, FLAC, OGG, MP4, MOV und mehr. Wer gerade spricht, steht nicht im Text.'],
    ],
  },
  end: {
    title: ['Diktier deine', 'nächste Mail.'],
    text: { win: 'Strg + Win halten, sprechen, loslassen. 14 Tage gratis, ganz ohne Anmeldung.', mac: 'Fn halten, sprechen, loslassen. 14 Tage gratis, ganz ohne Anmeldung.' },
  },
  footer: { privacy: 'Datenschutz', legal: 'Impressum', privacyHref: '/de/datenschutz', legalHref: '/de/impressum' },
};
