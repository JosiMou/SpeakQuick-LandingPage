/** Words that differ between Windows (two keys) and a Mac (one key). Both are in the page, CSS shows one. */
export type Both = { win: string; mac: string };
type Lines = [string, string];

export interface Copy {
  lang: 'en' | 'de';
  home: string;
  title: string;
  description: string;
  nav: Record<'how' | 'privacy' | 'price' | 'questions' | 'blog' | 'download' | 'menu' | 'other', string>;
  buttons: Record<'windows' | 'windowsSoon' | 'mac' | 'phone' | 'missing' | 'mailSubject', string>;
  bar: { listening: string; long: Both };
  hero: {
    kind: string; title: Lines; lead: Both; terms: string;
    /** What is said, and what SpeakQuick writes. They take turns. */
    scenes: { title: string; said: string; text: string }[];
    pause: string; play: string;
  };
  said: {
    title: Lines;
    /** `true`: a word that is left out. */
    um: { quote: [text: string, out?: boolean][]; note: string };
    address: { quote: string; note: string };
    language: { quote: string; quoteLang: string; note: string };
    chat: Record<'title' | 'them' | 'you', string>;
    form: Record<'title' | 'address', string>;
    note: { title: string; text: string[] };
  };
  speed: { title: Lines } & Record<'text' | 'spoken' | 'typed' | 'window' | 'message' | 'typedText', string>;
  long: { title: Lines; text: Both; window: string; speech: string };
  recordings: {
    title: Lines; text: string; formats: string;
    /** The first one becomes the text in the window. */
    files: [name: string, kind: string][];
    window: string; speech: string[];
  };
  ai: {
    title: Lines; text: string; quote: [text: string, out?: boolean][];
    mail: { title: string; text: string };
    chat: Record<'title' | 'them' | 'you', string>;
    other: { title: string; text: string; lang: string };
    /** Under the three windows: where, and the tone it has there. */
    tones: [where: string, tone: string][];
    note: Both;
  };
  small: Record<'undo' | 'quiet' | 'keys' | 'keep' | 'bar', [title: string, text: string]>;
  /** The legend is about the languages that come with the app. They are orange. */
  languages: { title: Lines; text: string; legend: [mark: string, meaning: string] };
  texts: {
    title: Lines; text: string;
    days: [day: string, texts: [time: string, text: string, app: string][]][];
    fix: { note: string };
  };
  privacy: { title: Lines; text: string; report: Record<'title' | 'text' | 'offline', string>; facts: [string, string][] };
  price: {
    price: string; tax: string; nothing: string; title: string; text: string;
    receipt: { rest: string[] } & Record<'for' | 'trial' | 'app' | 'total' | 'end', string>;
  };
  questions: { title: string; list: [string, string][] };
  end: { title: Lines; text: Both };
  footer: Record<'privacy' | 'legal' | 'privacyHref' | 'legalHref', string>;
}
