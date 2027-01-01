/** The words around the articles, in both languages. */
export const blog = {
  en: {
    path: '/blog',
    metaTitle: 'SpeakQuick Blog: Dictation Guides for Windows and Mac',
    description: 'How to dictate on Windows and Mac, which dictation apps are worth their price, and what to do when one mishears you.',
    title: ['Get more out', 'of dictation.'],
    lead: 'How to set it up on Windows and Mac, which apps are worth their price, and what to do when it mishears you.',
    newest: 'Newest', all: 'All articles', contents: 'In this article', next: 'Read next', where: 'You are here', home: 'Home',
    minutes: 'min', updated: 'Updated', dates: 'en-GB',
    card: { title: ['Type by voice.', 'Pay once.'], text: 'Talk, and it’s typed right where your cursor is. Your voice never leaves your computer. 14 days free, no word limit. €38 plus VAT to keep it.', button: 'Try it free' },
  },
  de: {
    path: '/de/blog',
    metaTitle: 'SpeakQuick Blog: Diktieren unter Windows und am Mac',
    description: 'Wie du am Windows-PC und am Mac diktierst, welche Diktier-Apps ihren Preis wert sind und was hilft, wenn eine dich falsch versteht.',
    title: ['Mehr aus dem', 'Diktieren holen.'],
    lead: 'Wie du es unter Windows und am Mac einrichtest, welche Apps ihren Preis wert sind und was hilft, wenn dich eine falsch versteht.',
    newest: 'Neu', all: 'Alle Artikel', contents: 'In diesem Artikel', next: 'Weiterlesen', where: 'Du bist hier', home: 'Startseite',
    minutes: 'Min.', updated: 'Aktualisiert am', dates: 'de-DE',
    card: { title: ['Diktieren', 'ohne Abo.'], text: 'SpeakQuick schreibt, was du sagst, und deine Stimme bleibt auf deinem Computer. 14 Tage gratis, kein Wortlimit. Danach einmalig 38 € zzgl. MwSt.', button: 'Gratis testen' },
  },
};
export type Lang = keyof typeof blog;
