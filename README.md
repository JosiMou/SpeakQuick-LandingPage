# speakquick.app

The website of SpeakQuick: landing page, blog and legal pages, in English and German. Built with [Astro](https://astro.build), made for Cloudflare. The result is plain files, no server code.

The design is in [Paper](https://app.paper.design/file/01MB4AST5QJ4BYHQPD351QJG67): page 5 is the landing page, page 6 the blog.

| Command | What it does |
|---|---|
| `npm run dev` | The site while you work on it |
| `npm run build` | Builds it into `dist/` |
| `npm run preview` | Shows `dist/` the way Cloudflare serves it |
| `npm run check` | Looks for mistakes in the code |
| `npm test` | Builds, then tests every page in Chrome |
| `npm run ready` | Says whether the built site can go live |
| `npm run pictures` | Draws the article covers and link pictures again |
| `npm run keyboards` | Draws the keyboards again |

## Where things are

- `src/copy/` all words of the landing page (`en.ts`, `de.ts`) and around the blog (`blog.ts`)
- `src/components/landing/` one file for each section of the landing page
- `content/blog/` the English articles, `content/blog/de/` the German ones
- `public/updates/` where the app people have today looks for new versions. Do not move or rename these.

## A new article

Add `content/blog/my-article.mdx`. The file name is the address: `/blog/my-article`.

```mdx
---
title: "What Google and the page show as the title"
description: "One or two sentences."
date: "2027-01-15"
category: "Guides"
tags: ["dictation", "windows"]
cover: keys-windows
---

## In short

- This part becomes the box at the top. In German: "Kurz gesagt".

Press <kbd>Ctrl</kbd> <kbd>Win</kbd> and talk.

<Callout type="tip" title="Small tip">Text</Callout>
```

- `cover` is optional: `keys-windows`, `keys-mac`, `receipt`, `unplugged` or `words`.
- `updated` is optional: the day of the last real change.
- If the same article exists in the other language under another file name, write that name in `other`.

The overview, the contents list, "Read next" and the sitemap follow by themselves.

## Going live

speakquick.app runs on Vercel. The new site is on Cloudflare at a test address, https://speakquick-site.josef-256.workers.dev, which Google is told to leave out. `npx wrangler deploy` puts a new version there. Until the domain moves, these are open:

1. Put both installers online. They are about 75 MB and Cloudflare takes 25 MB for a file of the site, so they need R2 or GitHub.
2. Set `PUBLIC_DOWNLOAD_WINDOWS` and `PUBLIC_DOWNLOAD_MAC` (in `.env`), then `npm run build`, `npm run ready` and `npm test`. Without the link for Windows the page says "coming soon" there. Without the one for the Mac its button does nothing, and `npm run ready` says no.
3. Add speakquick.app to the Cloudflare account in `wrangler.jsonc`. Copy the records that point to Vercel and the Google TXT record, so that nothing changes for visitors yet.
4. Set up mail forwarding for support@speakquick.app in Cloudflare. Namecheap does it today, and stops when the name servers change.
5. Change the name servers at Namecheap.
6. To go live: add `"routes": [{ "pattern": "speakquick.app", "custom_domain": true }]` to `wrangler.jsonc`, delete the records that point to Vercel, deploy, and send `www` to `speakquick.app` with a redirect rule.
