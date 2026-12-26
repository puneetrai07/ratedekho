// CHANGE THIS before you launch: the address people will type to reach your site.
// Used for canonical links, the sitemap, robots.txt and social sharing tags.
// You can also set a PUBLIC_SITE_URL environment variable in Cloudflare Pages.
export const SITE_URL = (process.env.PUBLIC_SITE_URL || 'https://ratedekho.pages.dev').replace(/\/+$/, '');
