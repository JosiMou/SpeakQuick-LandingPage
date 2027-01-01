// All words of the landing page in English. de.ts has the same shape.
// What the app does and does not do is in the app's own repo: docs/dictation.md and docs/languages.md.
import type { Copy } from './types';

export const en: Copy = {
  lang: 'en',
  home: '/',
  title: 'SpeakQuick: Offline Dictation Software for Mac and Windows',
  description: 'Talk, and it’s typed right where your cursor is. Your voice never leaves your computer. 14 days free, no word limit. €38 plus VAT once, no subscription.',
  nav: { how: 'How it works', privacy: 'Privacy', price: 'Price', questions: 'Questions', blog: 'Blog', download: 'Try it free', menu: 'Menu', other: 'Deutsch' },
  buttons: { windows: 'Download for Windows', windowsSoon: 'Windows: coming soon', mac: 'Download for Mac', phone: 'Send yourself the link', missing: 'The download is not ready yet', mailSubject: 'SpeakQuick for my computer' },
  bar: { listening: 'Listening', long: { win: '2:14, tap Ctrl + Win to finish', mac: '2:14, tap Fn to finish' } },
  hero: {
    kind: 'Offline dictation software for Mac and Windows',
    title: ['Type by voice.', 'Pay once.'],
    lead: {
      win: 'Hold Ctrl + Win, talk, let go. Your words appear wherever your cursor is, and your voice never leaves your PC.',
      mac: 'Hold Fn, talk, let go. Your words appear wherever your cursor is, and your voice never leaves your Mac.',
    },
    terms: '14 days free, no word limit, no card. €38 plus VAT to keep it.',
    scenes: [
      { title: 'Re: Kitchen on Thursday', said: 'hi Lena um the shelves look great I’ll bring the uh new handles on Thursday', text: 'Hi Lena, the shelves look great. I’ll bring the new handles on Thursday.' },
      { title: 'Saturday', said: 'pick up the paint um call the plumber back and water the plants', text: 'Pick up the paint, call the plumber back and water the plants.' },
      { title: 'Re: Invoice for December', said: 'hello Tom uh the invoice is attached thanks for um paying so quickly last time', text: 'Hello Tom, the invoice is attached. Thanks for paying so quickly last time.' },
    ],
    pause: 'Pause the animation', play: 'Play the animation',
  },
  said: {
    title: ['Your words.', 'Minus the ums.'],
    um: { quote: [['“'], ['Um', true], [', can we '], ['uh', true], [' move lunch to one? I’m still at the workshop.”']], note: 'SpeakQuick adds the commas and full stops by itself.' },
    address: { quote: '“My address.”', note: 'Save your address once. Two words fill it in.' },
    language: { quote: '“Kannst du morgen die Schlüssel mitbringen?”', quoteLang: 'de', note: 'Reply in German without changing a setting.' },
    chat: { title: 'Mira', them: 'I booked a table for half past twelve.', you: 'Can we move lunch to one? I’m still at the workshop.' },
    form: { title: 'Delivery details', address: 'Address' },
    note: { title: 'Notiz an Paul', text: ['Der Keller ist wieder trocken, danke dir.', 'Kannst du morgen die Schlüssel mitbringen?'] },
  },
  speed: {
    title: ['3× faster', 'than typing.'],
    text: 'Most people speak about 150 words a minute and type about 52. This message takes four seconds to say and about twelve to type.',
    spoken: 'Spoken, after 4 seconds', typed: 'Typed, after 4 seconds',
    window: 'Team',
    message: 'I’m running ten minutes late. Please go ahead without me.',
    typedText: 'I’m running ten min',
  },
  long: {
    title: ['Tap twice.', 'Both hands free.'],
    text: {
      win: 'Tap Ctrl + Win twice and talk for up to ten minutes. Tap once more and the whole text is there.',
      mac: 'Tap Fn twice and talk for up to ten minutes. Tap once more and the whole text is there.',
    },
    window: 'Speech for Grandma’s 80th',
    speech: 'Dear Grandma, I was told to keep this short, so I practised with a stopwatch and failed every time. When I was seven you taught me how to make dumplings. You never told me how much flour. You said the dough would let me know, and I’m still waiting for it to say something. You kept every drawing I ever gave you, even the horse that looked like a table. Last week I found it on your fridge again, thirty years later, next to the one from my daughter. Hers looks like a horse. So this is what I wanted to say. Thank you for the dumplings, for the fridge, and for never once telling me it was a table.',
  },
  recordings: {
    title: ['Recordings in.', 'Text out.'],
    text: 'Drop in a voice memo, an interview or a video. An M5 Mac transcribes an hour of speech in about 75 seconds.',
    formats: 'Any length, and never uploaded. Save the text as a Word file or PDF.',
    files: [['Interview with Jonas.m4a', 'Audio, 1:02:10'], ['Lecture 4.mp3', 'Audio, 1:28:05'], ['Mum’s birthday.mov', 'Video, 6:20']],
    window: 'Interview with Jonas',
    speech: ['How did you end up building boats? Your family had a bakery.', 'By accident, really. A customer needed a hand with an old dinghy, and I said I’d come by for one afternoon. I stayed the whole summer.', 'And the bakery?', 'My sister runs it now. She’s better at getting up at three in the morning than I ever was. I still bring the bread to the yard on Fridays, so nobody there complains.'],
  },
  ai: {
    title: ['Changed your mind?', 'Keep talking.'],
    text: 'The built-in AI drops the false starts and keeps your corrections. It’s free, runs on your computer and takes one click to add.',
    quote: [['“'], ['Um,', true], [' so I think '], ['we should,', true], [' we should meet on '], ['Tuesday, no, wait,', true], [' Wednesday at three.”']],
    mail: { title: 'Re: Plans for the kitchen', text: 'So I think we should meet on Wednesday at 3.' },
    chat: { title: 'Mira', them: 'When do we look at the tiles?', you: 'How about we meet on Wednesday at three?' },
    other: { title: 'Obra de la cocina', text: 'Creo que deberíamos vernos el miércoles a las tres.', lang: 'es' },
    tones: [['Built-in AI', 'cleaned up'], ['With another AI', 'friendly'], ['With another AI', 'in Spanish']],
    note: {
      win: 'Connect another AI to choose a tone and a language for each app. Ollama and LM Studio are free, or use your own OpenAI or Anthropic account.',
      mac: 'Connect another AI to choose a tone and a language for each app. Apple Intelligence (macOS 26), Ollama and LM Studio are free, or use your own OpenAI or Anthropic account.',
    },
  },
  small: {
    undo: ['Take it back', 'One click removes what you just said.'],
    quiet: ['Quiet while you speak', 'Your music goes silent, and comes back when you finish.'],
    keys: ['Your own keys', 'Pick the ones you hold to talk.'],
    keep: ['Your history', 'Keep it, let it expire or switch it off.'],
    bar: ['Big, small or hidden', 'Three sizes for the bar, or none at all.'],
  },
  languages: {
    title: ['78 languages.', 'No switching.'],
    text: 'Choose your languages once. SpeakQuick hears which one you’re speaking.',
    legend: ['Included', 'English, French, German, Russian and Ukrainian. The others are a small download each.'],
  },
  texts: {
    title: ['Tab closed?', 'Text saved.'],
    text: 'Search everything you’ve dictated, copy it and paste it back. It’s all on your computer.',
    days: [
      ['Today', [['21:06', 'I’ll bring the new handles, so please leave the old ones.', 'Mail'], ['14:31', 'I’m running ten minutes late. Please go ahead without me.', 'Chat'], ['12:02', 'Can we move lunch to one? I’m still at the workshop.', 'Chat'], ['08:15', 'Kannst du morgen die Schlüssel mitbringen?', 'Notes']]],
      ['Yesterday', [['17:46', 'Please send me the plan before Friday.', 'Mail'], ['16:03', 'Call the workshop about the van.', 'Notes'], ['09:20', 'The samples arrived this morning, thank you.', 'Mail']]],
    ],
    fix: { note: 'Correct a name once. SpeakQuick remembers it.' },
  },
  privacy: {
    title: ['Nobody listens in.', 'Not even us.'],
    text: 'Your speech becomes text right on your computer, with no cloud and no server. Pull out the cable and it keeps writing.',
    report: { title: 'Report, week 52', text: 'The internet’s been down since nine, so you’ll get this a bit later. The heating on the second floor is done, the third floor follows on Monday.', offline: 'No internet' },
    facts: [
      ['No audio saved', 'Your voice becomes text, and then it’s gone.'],
      ['No account', 'Try it without even giving us your email.'],
      ['Your texts stay, too', 'On your computer, unless you connect an online AI.'],
    ],
  },
  price: {
    price: '€38', tax: 'plus VAT', nothing: '€0',
    title: 'Once. No subscription.',
    text: 'Several popular dictation apps charge $144 a year. Try all of SpeakQuick free for 14 days, with no word limit and no card. Then decide.',
    receipt: { for: 'For one computer', trial: 'Day 1 to 14', app: 'The app', rest: ['Next month', 'The month after', 'Next year', 'The year after that'], total: 'Total', end: '30-day money-back guarantee.' },
  },
  questions: {
    title: 'Before you download',
    list: [
      ['What happens after the 14 days?', 'You won’t be charged, because we never ask for a card. Buy it once to keep dictating. Your texts are still there either way.'],
      ['Does voice to text work in every app?', 'It writes wherever your cursor is: email, chats, documents, your browser. If a window won’t take the text, it’s on your clipboard, ready to paste.'],
      ['Will it run on my computer?', 'On any Mac with an Apple chip and macOS 13 or newer. SpeakQuick for Windows 11 is coming soon. One licence covers one computer, and you can move it to a new one.'],
      ['Which languages does it write?', 'All 78 above. The built-in AI corrects English, German, Spanish and French. Some languages are still weaker or not tested yet, and the app marks them.'],
      ['When do I need the internet?', 'About once a month to check your licence, and to add a language or the built-in AI. If you connect an online AI, it gets your text, never your voice.'],
      ['Which files can I transcribe?', 'Audio and video of any length: M4A, MP3, WAV, FLAC, OGG, MP4, MOV and more. The text doesn’t say who is speaking.'],
    ],
  },
  end: {
    title: ['Your next email?', 'Say it.'],
    text: { win: 'Hold Ctrl + Win, talk, let go. Free for 14 days, without signing up.', mac: 'Hold Fn, talk, let go. Free for 14 days, without signing up.' },
  },
  footer: { privacy: 'Privacy policy', legal: 'Legal notice', privacyHref: '/privacy', legalHref: '/legal-notice' },
};
