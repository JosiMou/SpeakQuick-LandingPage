// What SpeakQuick costs, as each visitor has to pay it. The shop (Polar) has the last word: 38 euros or
// dollars, and it adds the tax of the buyer's country. In the EU and the UK people have to see the price
// with that tax in it, so the page asks Cloudflare which country they are in.

const NET = 38;

/** Standard VAT in percent, read on 31 Dec 2026: europa.eu/youreurope/business/taxation/vat/vat-rules-rates,
 * and for the UK taxfoundation.org. Look again when a country changes it. */
const VAT: Record<string, number> = {
  AT: 20, BE: 21, BG: 20, CY: 19, CZ: 21, DE: 19, DK: 25, EE: 24, ES: 21, FI: 25.5, FR: 20, GB: 20, GR: 24, HR: 25, HU: 27, IE: 23,
  IT: 22, LT: 21, LU: 17, LV: 21, MT: 18, NL: 21, PL: 23, PT: 23, RO: 21, SE: 25, SI: 22, SK: 23,
};
/** Has VAT but not the euro. The shop has no price in their money, so it asks for dollars there. */
const NO_EURO = ['CZ', 'DK', 'GB', 'HU', 'PL', 'RO', 'SE'];

export type Lang = 'en' | 'de';
export type Part = 'full' | 'number' | 'tax';

/** `country`: two letters. Without one nobody knows: English pages then say what comes on top, German ones
 * have the price for Germany. */
export function priceIn(lang: Lang, country = lang === 'de' ? 'DE' : ''): Record<Part, string> {
  const vat = VAT[country];
  const sign = !country || (vat && !NO_EURO.includes(country)) ? '€' : '$';
  const amount = vat ? (NET * (1 + vat / 100)).toFixed(2) : String(NET);
  const percent = String(vat);
  if (lang === 'de') {
    const number = `${amount.replace('.', ',')}\u00a0${sign}`;
    return vat
      ? { number, full: `${number} inkl. MwSt.`, tax: `inkl. ${percent.replace('.', ',')}\u00a0% MwSt.` }
      : { number, full: `${number} zzgl. Steuern`, tax: 'zzgl. Steuern' };
  }
  const number = sign + amount;
  if (vat) return { number, full: `${number} including VAT`, tax: `including ${percent}% VAT` };
  const more = country ? 'plus tax' : 'plus VAT';
  return { number, full: `${number} ${more}`, tax: more };
}
