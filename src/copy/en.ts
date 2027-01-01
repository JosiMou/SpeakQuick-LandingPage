// All words of the landing page in English. de.ts has the same shape.
// What the app does and does not do is in the app's own repo: docs/dictation.md and docs/languages.md.
import type { Copy } from './types';

export const en: Copy = {
  lang: 'en',
  home: '/',
  title: 'SpeakQuick: Dictation Software for Windows and Mac',
  description: 'Hold two keys, talk, and your words appear at the cursor. Your voice stays on your computer. Free for 14 days, then €38 plus VAT, once.',
  nav: { how: 'How it works', privacy: 'Privacy', price: 'Price', questions: 'Questions', blog: 'Blog', download: 'Download', menu: 'Menu', other: 'Deutsch' },
  buttons: { windows: 'Download for Windows', windowsSoon: 'Windows: coming soon', mac: 'Download for Mac', phone: 'Send yourself the link', missing: 'The download is not ready yet', mailSubject: 'SpeakQuick for my computer' },
  bar: { listening: 'Listening', long: { win: '2:14, tap Ctrl + Win to finish', mac: '2:14, tap Fn to finish' } },
  hero: {
    kind: 'Dictation software for Windows and Mac',
    title: ['Type with', 'your voice.'],
    lead: {
      win: 'Hold two keys, talk, and your words appear at the cursor.',
      mac: 'Hold one key, talk, and your words appear at the cursor.',
    },
    terms: 'Free for 14 days. Then €38 plus VAT, once. No subscription.',
    scenes: [
      { title: 'Re: Kitchen on Thursday', said: 'hi Lena um the shelves look great I’ll bring the uh new handles on Thursday', text: 'Hi Lena, the shelves look great. I’ll bring the new handles on Thursday.' },
      { title: 'Saturday', said: 'pick up the paint um call the plumber back and water the plants', text: 'Pick up the paint, call the plumber back and water the plants.' },
      { title: 'Re: Invoice for December', said: 'hello Tom uh the invoice is attached thanks for um paying so quickly last time', text: 'Hello Tom, the invoice is attached. Thanks for paying so quickly last time.' },
    ],
    pause: 'Pause the animation', play: 'Play the animation',
  },
  said: {
    title: ['You can say “um”.', 'It won’t write it.'],
    um: { quote: [['“'], ['Um', true], [', can we '], ['uh', true], [' move lunch to one? I’m still at the workshop.”']], note: 'It leaves out the ums and uhs, and puts in the commas and full stops.' },
    address: { quote: '“My address.”', note: 'Save what you type all the time. Say “my address” and the whole address is there.' },
    language: { quote: '“Kannst du morgen die Schlüssel mitbringen?”', quoteLang: 'de', note: 'It writes 78 languages and hears which of yours you’re speaking, so there’s nothing to switch.' },
    chat: { title: 'Mira', them: 'Table is booked for half past twelve!', you: 'Can we move lunch to one? I’m still at the workshop.' },
    form: { title: 'Delivery details', address: 'Address' },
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
  recordings: {
    title: ['Turn recordings', 'into text.'],
    text: 'Drop in a voice memo, an interview or a video. An hour of speech takes about 75 seconds on an M5 Mac, and the file stays on your computer.',
    formats: 'Opens m4a, mp3, wav, flac, ogg, mp4, mov and more. A longer pause starts a new paragraph. You can save the text as a Word file or PDF. It doesn’t mark who is speaking.',
    files: [['Interview with Jonas.m4a', 'Sound, 42:10'], ['Lecture 4.mp3', 'Sound, 1:28:05'], ['Mum’s birthday.mov', 'Video, 6:20']],
    window: 'Interview with Jonas',
    speech: ['How did you end up building boats? Your family had a bakery.', 'By accident, really. A customer needed a hand with an old dinghy, and I said I’d come by for one afternoon. I stayed the whole summer.', 'And the bakery?', 'My sister runs it now. She’s better at getting up at three in the morning than I ever was. I still bring the bread to the yard on Fridays, so nobody there complains.'],
  },
  ai: {
    title: ['Casual in chats.', 'Formal in emails.'],
    text: 'The built-in AI tidies up what you said, for free. Connect another one to pick a tone for each app, or have it written in another language.',
    quote: [['“'], ['Um, so', true], [' I think '], ['we should,', true], [' we should meet on '], ['Tuesday, no, wait,', true], [' Wednesday at three.”']],
    mail: { title: 'Re: Plans for the kitchen', text: 'I suggest that we meet on Wednesday at three o’clock.' },
    chat: { title: 'Mira', them: 'When do we look at the tiles?', you: 'How about we meet on Wednesday at three?' },
    other: { title: 'Obra de la cocina', text: 'Creo que deberíamos vernos el miércoles a las tres.', lang: 'es' },
    tones: [['Emails', 'Formal'], ['Chats', 'Friendly'], ['Browser', 'Spanish']],
    note: {
      win: 'It’s off until you choose an AI. The built-in one is downloaded once (484 MB for English) and runs on your computer, in English, German, Spanish and French. A few low-cost PCs can’t run it. For tones and translation, free ones run there too: Ollama or LM Studio. Or use your own account at OpenAI or Anthropic. Then your texts go there, your voice never does.',
      mac: 'It’s off until you choose an AI. The built-in one is downloaded once (484 MB for English) and runs on your computer, in English, German, Spanish and French. For tones and translation, free ones run there too: Apple’s (macOS 26), Ollama or LM Studio. Or use your own account at OpenAI or Anthropic. Then your texts go there, your voice never does.',
    },
  },
  small: {
    undo: ['Take it back', 'One click removes the text you just spoke.'],
    quiet: ['Quiet while you speak', 'Music goes off when you start and comes back when you stop.'],
    keys: ['Your own keys', 'Pick the keys you hold down to speak.'],
    keep: ['Texts that expire', 'Keep them for good, for a while, or not at all.'],
    bar: ['A bar you can shrink', 'Three sizes, three looks, or hidden.'],
  },
  languages: {
    title: ['Speak any of', '78 languages.'],
    text: 'Choose the ones you speak, and SpeakQuick hears which one it is. Five are there from the start, the others are a small download each.',
    legend: { start: ['Orange', 'there from the start'], mistakes: ['Dotted', 'makes more mistakes'], untested: ['Grey', 'not tested yet'] },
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
    text: 'SpeakQuick turns speech into text right on your computer, even without internet. Your texts stay there too, unless you connect an online AI of your own.',
    report: { title: 'Report, week 52', text: 'The internet’s been down since nine, so you’ll get this a bit later. The heating on the second floor is done, the third floor follows on Monday.', offline: 'No internet' },
    facts: [
      ['Your voice is never saved', 'It’s used to write the text, and then it’s gone.'],
      ['No account', 'Download it and start talking. You don’t even give us your email.'],
      ['Online about once a month', 'To check your licence, and once when you add a language or the built-in AI. Your texts only go online if you connect an online AI.'],
    ],
  },
  price: {
    price: '€38', tax: 'plus VAT', nothing: '€0',
    title: 'Once. Not every month.',
    text: 'Many dictation apps charge around $15 a month. SpeakQuick costs €38 plus VAT, once. Try it for 14 days without a card, and if you buy it and change your mind, you have 30 days to get your money back.',
    receipt: { for: 'For one computer, Windows or Mac', trial: 'Day 1 to 14', app: 'The app', rest: ['Next month', 'The month after', 'Next year', 'The year after that'], total: 'Altogether', end: 'No subscription.' },
  },
  questions: {
    title: 'Before you download',
    list: [
      ['Will it get every word right?', 'No, and names are the hardest. Fix a word once and it’s spelled right from then on. How well it hears you depends on your voice and microphone, so try it for 14 days first.'],
      ['What computer do I need?', 'A PC with Windows 11, or a Mac with an Apple chip and macOS 13 or newer.'],
      ['Which languages does it write?', 'The 78 in the list above. English, French, German, Russian and Ukrainian are there from the start, the others download when you pick them. Some make more mistakes than others, and the app tells you which. If it hears the wrong language, one click writes the text again.'],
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
