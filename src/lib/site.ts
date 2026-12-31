export const SITE = 'https://speakquick.app';
export const SUPPORT = 'support@speakquick.app';

/** Where the installers are. Without the one for Windows the page says "coming soon". Without the one for
 * the Mac its button leads nowhere and `npm run ready` says no.
 * They are too big (73 MB) to lie next to the pages: Cloudflare takes 25 MB for each file. */
export const DOWNLOADS = {
  windows: import.meta.env.PUBLIC_DOWNLOAD_WINDOWS as string | undefined,
  mac: import.meta.env.PUBLIC_DOWNLOAD_MAC as string | undefined,
};

export const address = (path: string) => SITE + (path === '/' ? '' : path);

/** What search engines read about the app. */
export function appData(description: string, path: string) {
  const offer = (priceCurrency: string) => ({
    '@type': 'Offer', price: '38', priceCurrency, availability: 'https://schema.org/InStock',
    priceSpecification: { '@type': 'UnitPriceSpecification', price: '38', priceCurrency, valueAddedTaxIncluded: false },
  });
  return {
    '@context': 'https://schema.org',
    '@type': 'SoftwareApplication',
    name: 'SpeakQuick',
    description,
    url: address(path),
    image: `${SITE}/speakquick-icon-1024.png`,
    applicationCategory: 'UtilitiesApplication',
    operatingSystem: 'Windows 11, macOS 13 or newer on Apple silicon',
    offers: [offer('EUR'), offer('USD')],
    publisher: { '@type': 'Organization', name: 'SpeakQuick', url: SITE, logo: `${SITE}/speakquick-icon-1024.png` },
  };
}
