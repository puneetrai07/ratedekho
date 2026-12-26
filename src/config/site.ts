/**
 * Central settings for the whole website. Edit this file to change the brand,
 * contact address, tax rate and optional services. Everything optional is OFF
 * while its value is an empty string.
 */
export const site = {
  name: 'RateDekho',
  tagline: 'Know the rate. Check the bill. Pay smarter.',
  description:
    'Independent Indian gold and silver price information with free jewellery price, old gold and quotation comparison calculators.',
  locale: 'en_IN',
  /** Shown on the Contact and legal pages. Set your real address before launch. */
  contactEmail: 'to be updated',
  /** Your name or business name, shown in the legal pages. */
  operatorName: 'Developer of RateDekho',
  legalLastUpdated: '2026-12-25',

  tax: {
    /**
     * GST (%) on the total value of a retail jewellery sale, per the CBIC
     * gems and jewellery sectoral FAQ. Re-check before changing.
     */
    jewelleryGstPercent: 3,
    sourceUrl: 'https://cbic-gst.gov.in/hindi/sectoral-faq.html',
  },

  rates: {
    /** A rate older than this many hours is flagged as stale. */
    staleAfterHours: 36,
  },

  /** Google Analytics 4 measurement ID, e.g. 'G-XXXXXXXXXX'. */
  googleAnalyticsId: '',
  /** Google Search Console HTML-tag verification code (the content value only). */
  searchConsoleVerification: '',

  adsense: {
    /** Set only after AdSense approves your site, e.g. 'ca-pub-1234567890123456'. */
    publisherId: '',
    /** Ad unit slot IDs from your AdSense account. */
    slots: { inArticle: '', belowCalculator: '' },
  },
};

export const isAdsenseConfigured = /^ca-pub-\d{16}$/.test(site.adsense.publisherId);
export const isAnalyticsConfigured = /^G-[A-Z0-9]+$/.test(site.googleAnalyticsId);
