# RateDekho

**Know the rate. Check the bill. Pay smarter.**

An independent Indian gold and silver information website with a jewellery price calculator, old gold calculator, making charges calculator and three-way quotation comparison. It needs no database, API key or paid service.

**Built with:** Astro, TypeScript, plain CSS, a little browser JavaScript, Vitest for tests. The font (Inter, open licence) is bundled with the site.

---

## Before you launch: 6 things only you can do

| # | What | Where |
|---|------|-------|
| 1 | Set your real website address | `src/config/site-url.mjs` (or the `PUBLIC_SITE_URL` variable in Cloudflare) |
| 2 | Set a contact email | `contactEmail` in `src/config/site.ts` |
| 3 | Put your name or business name in the legal pages | `operatorName` in `src/config/site.ts` |
| 4 | Have the Privacy Policy, Terms and Disclaimer reviewed (ideally by a lawyer) | `src/pages/` |
| 5 | Decide whether to publish rates (section 7) | `src/data/rates.json` |
| 6 | Check the name "RateDekho" for trademark and domain availability | Outside this project |

The site works without number 5. It shows "rates not connected" and the calculators use the rate the visitor types.

---

## 1. Install Node.js

1. Go to https://nodejs.org and download the **LTS** installer (version 22.12 or newer).
2. Run it and accept the default options.
3. Open a new terminal (Windows: "Command Prompt"; Mac: "Terminal") and type:

```
node -v
npm -v
```

Each should print a version number.

## 2. Open the project in VS Code

1. Install VS Code from https://code.visualstudio.com
2. Unzip the project file.
3. In VS Code choose **File → Open Folder** and pick the `ratedekho` folder (the one containing `package.json`).
4. Choose **Terminal → New Terminal**. Type all commands below in that panel.

## 3. Install and run

```
npm install
npm run dev
```

Open http://localhost:4321 in your browser. Saved changes appear automatically. Press `Ctrl + C` to stop.

## 4. Check before publishing

```
npm run check         # finds type and template errors
npm run test          # tests the calculator formulas and rate data rules
npm run build         # creates the finished website in the dist folder
npm run check:links   # checks links and SEO tags (run after build)
npm run preview       # view the finished build locally
```

## 5. Where things are

```
src/config/      site name, email, tax rate, analytics, ads
src/data/        rates.json, affiliates.json
src/pages/       one file per page (the file name is the web address)
src/content/     articles written in Markdown
src/components/  header, footer, calculators, rate cards
src/lib/         calculation formulas and rate data code
src/styles/      global.css (all colours and layout)
public/          logo icons, social sharing image, _headers
tests/           unit tests
```

## 6. Edit website content

- **A page:** open the matching file in `src/pages/` and change the text between the tags. The `title` and `description` near the top are what Google may show.
- **A new article:** copy a file in `src/content/guides/`, rename it (for example `buying-gold-coins.md`), then edit the details between the `---` lines and the text. It appears in the article lists automatically.
- **Sources:** add one for every factual claim. Update the `updated` date when you change an article.
- **A new top-level page:** also add links to it in `src/components/Header.astro` or `Footer.astro`.

Facts that change and need rechecking from time to time: the 3% GST rate, the number of districts with mandatory hallmarking, and the hallmarking fee. The content was written in December 2026.

## 7. Update market rates

### First, permission

Publish only rates you are **allowed to republish**. Being visible on a website does not make a rate free to copy. Check the source's terms or get written permission (this applies to IBJA too). Do not scrape other sites. If you have no permitted source, leave the file empty.

### Editing the file

Open `src/data/rates.json`. See `src/data/rates.example.json` for the shape (its numbers are not real). Add one entry for each metal, purity, unit and city:

| Field | Meaning |
|---|---|
| `metal` | `"gold"` or `"silver"` |
| `purity` | gold: `"24K"`, `"22K"`, `"18K"`; silver: `"999"` |
| `unit` | `"gram"`, or `"kilogram"` (silver only) |
| `city` | `null` for a rate that is not city-specific, or `"Mumbai"` |
| `price` | rupees, a plain number without commas |
| `previousPrice` | the earlier rate, or `null` |
| `includesGst` | `true` or `false` |
| `type` | `"indicative"` or `"official-benchmark"` (only if the source really is one) |
| `sourceName`, `sourceUrl` | where you got it |
| `effectiveDate` | `"YYYY-MM-DD"` |
| `lastUpdated` | for example `"2027-01-15T11:30:00+05:30"` (India time) |

For each update:

1. Copy the old entry into the `history` list (this feeds the price chart, which shows 22K gold and 999 silver once there are two dates).
2. Change `previousPrice`, `price`, `effectiveDate` and `lastUpdated` in `records`.
3. Run `npm run test` and `npm run build`.
4. Commit and push (section 10). Cloudflare rebuilds the site.

A wrong format stops the build and tells you what to fix, so your live site keeps the previous version. A rate older than 36 hours shows a warning (change `staleAfterHours` in `site.ts`). Weekends and holidays will trigger it too.

The "Use published rate" button in the jewellery calculator appears only for national gold rates that exclude GST, so GST is not counted twice.

### Connecting an API later

Write a new object that follows `RateProvider` in `src/lib/rates/types.ts`, and assign it to `rateProvider` in `src/lib/rates/provider.ts`. Keep secret keys in Cloudflare environment variables, never in the code. Because this is a static site, rates refresh only when it is rebuilt.

## 8. Change logo and branding

- Logo: `src/components/Logo.astro`
- Icons and sharing image: replace `favicon.svg`, `favicon.ico`, `apple-touch-icon.png` (180×180) and `og-image.png` (1200×630) in `public/`
- Colours: the variables at the top of `src/styles/global.css`
- Name and tagline: `src/config/site.ts`. The name also appears in page titles and text, so use VS Code's **Edit → Replace in Files** to change it everywhere.

## 9. Change the GST rate

Edit `jewelleryGstPercent` in `src/config/site.ts`. The calculators update, but also edit the written guides that mention 3%, and the tests if you change the formulas.

## 10. Upload to GitHub

1. Create a free account at https://github.com
2. Install Git from https://git-scm.com/downloads
3. On GitHub, create a **new repository** named `ratedekho`. Do not add a README or other files.
4. In the VS Code terminal, one line at a time (replace `YOUR-USERNAME`):

```
git init
git add .
git commit -m "First version of RateDekho"
git branch -M main
git remote add origin https://github.com/YOUR-USERNAME/ratedekho.git
git push -u origin main
```

If Git asks who you are, run these once and repeat the commit:

```
git config --global user.name "Your Name"
git config --global user.email "you@example.com"
```

Later updates:

```
git add .
git commit -m "Describe what changed"
git push
```

## 11. Deploy with Cloudflare Pages (free plan)

1. Create a free account at https://dash.cloudflare.com
2. Open **Workers & Pages → Create application → Pages → Import an existing Git repository**. Cloudflare changes its menus now and then; see https://developers.cloudflare.com/pages/framework-guides/deploy-an-astro-site/
3. Authorise GitHub and choose your repository.
4. Set: Framework preset **Astro**, Build command `npm run build`, Build output directory `dist`.
5. Click **Save and Deploy**.
6. Note the address Cloudflare gives you (something like `ratedekho-abc.pages.dev`). If it is not `ratedekho.pages.dev`, do step 1 of "Before you launch" with the real address and push again.

## 12. Connect your own domain

1. Buy a domain from any registrar (this costs money; the `pages.dev` address is free).
2. In your Pages project open **Custom domains → Set up a domain** and follow the steps. A bare domain (`example.in`) needs the domain's nameservers pointed to Cloudflare.
3. Change the site address (launch step 1) to the new domain and push.

## 13. Google Analytics

1. At https://analytics.google.com create a property and a **Web** data stream.
2. Copy the Measurement ID (`G-XXXXXXXXXX`) into `googleAnalyticsId` in `site.ts`, then push.

This sets cookies. The privacy policy text updates itself, but this project has **no cookie consent banner**. Check what consent you need under India's data protection law and for visitors from other regions such as the EU before switching it on.

## 14. Google Search Console

1. At https://search.google.com/search-console add your site as a **URL prefix** property.
2. Choose the **HTML tag** method and copy only the `content="..."` value into `searchConsoleVerification` in `site.ts`. Push, then click **Verify**.
3. Under **Sitemaps**, submit `sitemap-index.xml`.

Ranking takes time and is never guaranteed.

## 15. AdSense (only after approval)

Approval is not guaranteed. Original, maintained content and working contact and policy pages help.

1. Apply at https://adsense.google.com. If it asks you to add a code to verify the site, setting `publisherId` adds the script.
2. Put your ID (`ca-pub-` plus 16 digits) in `adsense.publisherId`.
3. After approval, create ad units and put their slot numbers in `adsense.slots`.
4. Push. `/ads.txt` is generated from your publisher ID.
5. Set up the consent messages AdSense requires for your visitors (AdSense → Privacy & messaging).

Until then no ad code loads and no empty ad boxes appear.

## 16. Affiliate links

Edit `src/data/affiliates.json`, using only links from programmes that have accepted you:

```json
{
  "products": [
    {
      "title": "Pocket weighing scale",
      "description": "Why it is relevant, in your own words.",
      "url": "https://your-real-affiliate-link",
      "merchant": "Shop name",
      "pages": ["/gold-jewellery-calculator/"],
      "enabled": true
    }
  ]
}
```

Links appear with a disclosure. They can be placed on the jewellery calculator and on `/guides/` article pages; to show them elsewhere add `<AffiliateProducts />` to that page.

## Future jeweller listings

`src/lib/listings/types.ts` reserves a data shape. Nothing uses it yet. Label paid listings "Sponsored".

## Known limitations

- Rates are manual; there is no live feed.
- No cookie consent banner.
- No contact form (email link only), because that would need a server.
- English only.
- `npm audit` reports warnings in build tools used by Astro. They run while building, not in visitors' browsers. Run `npm update` from time to time. Do not use `npm audit fix --force`, which would downgrade Astro.

## If something goes wrong

- `npm` not found: reinstall Node.js and reopen VS Code.
- Build fails after editing rates: read the message; it names the faulty entry.
- Cloudflare build fails on the Node version: add the variable `NODE_VERSION` = `22` in the project settings.
