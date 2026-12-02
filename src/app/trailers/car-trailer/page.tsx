import type { Metadata } from 'next';
import { TrailerPage } from '@/components/TrailerPage';
import { bySlug } from '@/data/fleet';
import { pageMetadata } from '@/data/seo';

const trailer = bySlug('car-trailer')!;

// Indexing follows `verified` in src/data/fleet.ts, which is set from the owner's car carrier listing.
export const metadata: Metadata = {
  ...pageMetadata({
    title: trailer.seo.title,
    description: trailer.seo.description,
    path: `/trailers/${trailer.slug}`,
  }),
  ...(trailer.verified ? {} : { robots: { index: false, follow: false } }),
};

export default function CarTrailerPage() {
  return <TrailerPage trailer={trailer} />;
}
