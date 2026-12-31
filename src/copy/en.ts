// All words of the landing page in English. de.ts has the same shape.
// What the app does and does not do is in the app's own repo: docs/dictation.md and docs/languages.md.
import type { Copy } from './types';

export const en: Copy = {
  lang: 'en',
  home: '/',
  title: 'SpeakQuick: Dictation Software for Windows and Mac',
  description: 'Hold two keys, talk, and your words appear at the cursor. Your voice stays on your computer. Free for 14 days, then €38 once.',
  nav: { how: 'How it works', privacy: 'Privacy', price: 'Price', questions: 'Questions', blog: 'Blog', download: 'Download', menu: 'Menu', other: 'Deutsch' },
  buttons: { windows: 'Download for Windows', mac: 'Download for Mac', phone: 'Send yourself the link', missing: 'The download is not ready yet', mailSubject: 'SpeakQuick for my computer' },
  bar: { listening: 'Listening', long: { win: '2:14, tap Ctrl + Win to finish', mac: '2:14, tap Fn to finish' } },
  hero: {
    kind: 'Dictation software for Windows and Mac',
    title: ['Type with', 'your voice.'],
    lead: {
      win: 'Hold two keys, talk, and your words appear at the cursor. In emails, chats and documents.',
      mac: 'Hold one key, talk, and your words appear at the cursor. In emails, chats and documents.',
    },
    terms: 'Free for 14 days. Then €38 once, no subscription.',
    said: ['“Does ten', 'on Thursday', 'still work?”'],
    inbox: {
      title: 'Inbox',
      mails: [['Lena Hoffmann', '21:04', 'Kitchen on Thursday'], ['Print shop', '19:40', 'Your proofs are ready'], ['Jonas', '18:12', 'Keys for the flat'], ['City library', '16:55', 'Two books due on Monday'], ['Mira Vogt', '14:20', 'Photos from Sunday']],
    },
    mail: {
      title: 'Re: Kitchen on Thursday', to: 'To',
      text: ['Hi Lena, thanks for the photos. The shelves look great, but the drawer next to the oven still sticks a little.', 'I’ll bring the new handles, so please leave the old ones where they are.'],
    },
  },
  said: {
    title: ['You can say “um”.', 'It won’t write it.'],
    um: { quote: [['“'], ['Um', true], [', can we '], ['uh', true], [' move lunch to one? I’m still at the workshop.”']], note: 'It leaves out the ums and uhs, and puts in the commas and full stops.' },
    address: { quote: '“My address.”', note: 'Save what you type all the time. Say “my address” and the whole address is there.' },
    language: { quote: '“Kannst du morgen die Schlüssel mitbringen?”', quoteLang: 'de', note: 'It writes 78 languages and hears which of yours you’re speaking, so there’s nothing to switch.' },
    chat: { title: 'Mira', them: 'Table is booked for half past twelve!', you: 'Can we move lunch to one? I’m still at the workshop.' },
    form: { title: 'Delivery details', name: 'Name', address: 'Address', note: 'Note for the driver', noteText: 'Ring twice, please.' },
    note: { title: 'Notiz an Paul', text: ['Der Keller ist wieder trocken, danke dir.', 'Kannst du morgen die Schlüssel mitbringen?'] },
  },
  speed: {
    title: ['3× faster', 'than typing.'],
    text: 'People type about 52 words a minute and speak about 150. This message takes four seconds to say and twelve to type.',
    spoken: 'Spoken, after 4 seconds', typed: 'Typed, after 4 seconds',
    window: 'Team',
    message: 'I’m running ten minutes late, please go ahead without me.',
    typedText: 'I’m running ten min',
  },
  long: {
    title: ['Hands free for', 'ten minutes.'],
    text: {
      win: 'For letters, notes and speeches. Tap the two keys twice, let go and start talking. Tap once at the end and the whole text is there.',
      mac: 'For letters, notes and speeches. Tap the key twice, let go and start talking. Tap once at the end and the whole text is there.',
    },
    window: 'Speech for Grandma’s 80th',
    speech: 'Dear Grandma, I was told to keep this short, so I practised with a stopwatch and failed every time. When I was seven you taught me how to make dumplings. You never told me how much flour. You said the dough would let me know, and I have been waiting for a dough to speak to me ever since. You kept every drawing I ever gave you, even the horse that looked like a table. Last week I found it on your fridge again, thirty years later, next to the one from my daughter. Hers looks like a horse. So this is what I wanted to say. Thank you for the dumplings, for the fridge, and for never once telling me it was a table.',
  },
  texts: {
    title: ['Lost a text?', 'Search for it.'],
    text: 'SpeakQuick keeps everything you’ve dictated, on your computer only. Copy it again, or delete it.',
    days: [
      ['Today', [['21:06', 'I’ll bring the new handles, so please leave the old ones.', 'Mail'], ['14:31', 'I’m running ten minutes late, please go ahead without me.', 'Chat'], ['12:02', 'Can we move lunch to one? I’m still at the workshop.', 'Chat'], ['08:15', 'Kannst du morgen die Schlüssel mitbringen?', 'Notes']]],
      ['Yesterday', [['17:46', 'Please send me the plan before Friday.', 'Mail'], ['16:03', 'Call the workshop about the van.', 'Notes'], ['09:20', 'The samples arrived this morning, thank you.', 'Mail']]],
    ],
    fix: { note: 'Fix a name once and it’s spelled right from then on.' },
  },
  privacy: {
    title: ['Your voice stays', 'on your computer.'],
    text: 'SpeakQuick turns speech into text right on your computer, even without internet. Your texts stay there too, unless you connect an AI of your own to tidy them up.',
    report: { title: 'Report, week 52', text: 'The internet’s been down since nine, so you’ll get this a bit later. The heating on the second floor is done, the third floor follows on Monday.', offline: 'No internet' },
    facts: [
      ['Your voice is never saved', 'It’s used to write the text, and then it’s gone.'],
      ['No account', 'Download it and start talking. You don’t even give us your email.'],
      ['Online about once a month', 'To check your licence, and once when you add a language. Your texts are never part of it.'],
    ],
  },
  price: {
    price: '€38', nothing: '€0',
    title: 'Once. Not every month.',
    text: 'Many dictation apps charge around $15 a month. SpeakQuick costs €38, once. Try it for 14 days without a card, and if you buy it and change your mind, you have 30 days to get your money back.',
    receipt: { for: 'For one computer, Windows or Mac', trial: 'Day 1 to 14', app: 'The app', rest: ['Next month', 'The month after', 'Next year', 'The year after that'], total: 'Altogether', end: 'No subscription.' },
  },
  questions: {
    title: 'Before you download',
    list: [
      ['Will it get every word right?', 'No, and names are the hardest. Fix a word once and it’s spelled right from then on. How well it hears you depends on your voice and microphone, so try it for 14 days first.'],
      ['What computer do I need?', 'A PC with Windows 11, or a Mac with an Apple chip and macOS 13 or newer.'],
      ['Which languages does it write?', '78. English, French, German, Russian and Ukrainian are there from the start, the others download when you pick them. Some make more mistakes than others, and the app tells you which. If it hears the wrong language, one click writes the text again.'],
      ['What happens after the 14 days?', 'Dictation stops until you buy it. Nothing is charged, because we never asked for a card. Your texts are still there.'],
      ['Can I move it to a new computer?', 'Yes. Remove the key on the old computer, then enter it on the new one.'],
      ['Does voice to text work in every app?', 'It writes wherever your cursor is: email, chats, documents, your browser. If a window won’t take the text, it’s copied for you to paste.'],
    ],
  },
  end: {
    title: ['Try it on your', 'next email.'],
    text: { win: 'Hold the two keys, say it, let go. Free for 14 days, no card and no account.', mac: 'Hold the key, say it, let go. Free for 14 days, no card and no account.' },
  },
  footer: { privacy: 'Privacy policy', legal: 'Legal notice', privacyHref: '/privacy', legalHref: '/legal-notice' },
};
