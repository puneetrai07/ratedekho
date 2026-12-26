import type { APIRoute } from 'astro';
import { site, isAdsenseConfigured } from '../config/site';

export const GET: APIRoute = () => {
  const body = isAdsenseConfigured
    ? `google.com, ${site.adsense.publisherId.replace('ca-', '')}, DIRECT, f08c47fec0942fa0\n`
    : '# No advertising sellers are authorised for this site yet.\n';
  return new Response(body, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
};
