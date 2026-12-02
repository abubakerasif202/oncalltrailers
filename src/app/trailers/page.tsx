import type { Metadata } from 'next';
import { Breadcrumbs } from '@/components/Breadcrumbs';
import { FleetComparison } from '@/components/FleetComparison';
import { FleetSection } from '@/components/FleetSection';
import { Lines } from '@/components/Reveal';
import { pageMetadata } from '@/data/seo';

export const metadata: Metadata = pageMetadata({
  title: 'Trailer hire Sydney: cage, motorcycle and car trailers',
  description:
    'Trailer hire in Sydney: 12x6 cage box trailer $83.86, motorcycle trailer $38.34 and 16x6.6 car trailer $107.82 per day for a short hire. Pickup in Haberfield.',
  path: '/trailers',
});

export default function TrailersPage() {
  return (
    <>
      <section className="page-hero">
        <div className="container">
          <Breadcrumbs
            crumbs={[
              { name: 'Home', path: '/' },
              { name: 'Trailers', path: '/trailers' },
            ]}
          />
          <Lines as="h1" lines={['Our trailers']} />
          <p className="lead hero__lead">
            A cage box trailer, a motorcycle trailer and a car trailer. Compare them, then book through the approved
            booking platform or call us.
          </p>
        </div>
      </section>
      <FleetSection id="fleet" heading={['Choose your', 'trailer.']} />
      <FleetComparison />
    </>
  );
}
