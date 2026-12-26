import { getCollection } from 'astro:content';

/** Topic guides that have their own top-level pages. */
export const topicGuides = [
  { href: '/22k-vs-24k-gold/', title: 'Understanding 22K and 24K gold', text: 'What the carat and fineness numbers mean and which suits jewellery.' },
  { href: '/gold-making-charges/', title: 'How jewellery making charges work', text: 'Percentage, per-gram and flat charges, with a calculator.' },
  { href: '/gold-hallmarking-guide/', title: 'What BIS hallmarking means', text: 'The three marks, HUID verification and your remedy if purity falls short.' },
];

export async function getArticles() {
  return (await getCollection('guides')).sort(
    (a, b) => b.data.published.getTime() - a.data.published.getTime() || a.data.title.localeCompare(b.data.title),
  );
}
