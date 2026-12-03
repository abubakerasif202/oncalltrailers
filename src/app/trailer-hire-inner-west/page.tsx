import type { Metadata } from 'next';
import Link from 'next/link';
import { BookingLink } from '@/components/BookingLink';
import { Breadcrumbs } from '@/components/Breadcrumbs';
import { FleetSection } from '@/components/FleetSection';
import { PhoneIcon } from '@/components/Icons';
import { Lines, Reveal } from '@/components/Reveal';
import { telHref } from '@/data/booking';
import { PICKUP_HOURS_TEXT } from '@/data/fleet';
import { pageMetadata } from '@/data/seo';
import { site } from '@/data/site';

export const metadata: Metadata = pageMetadata({
  title: 'Trailer Hire Inner West Sydney | Haberfield Pickup',
  description:
    'Trailer hire in Sydney’s Inner West: car, cage box and motorcycle trailers to collect in Haberfield, 5 AM – 11:30 PM every day. Close to Five Dock, Leichhardt, Ashfield and Burwood.',
  path: '/trailer-hire-inner-west',
});

/** Suburbs around the Haberfield pickup. A list of neighbours, not a delivery or service promise. */
const NEARBY = [
  'Haberfield',
  'Five Dock',
  'Leichhardt',
  'Ashfield',
  'Summer Hill',
  'Lilyfield',
  'Drummoyne',
  'Abbotsford',
  'Croydon',
  'Burwood',
  'Annandale',
  'Petersham',
  'Dulwich Hill',
  'Marrickville',
  'Concord',
  'Strathfield',
] as const;

export default function InnerWestPage() {
  const tel = telHref(site.phone);
  return (
    <>
      <section className="page-hero">
        <div className="container">
          <Breadcrumbs
            crumbs={[
              { name: 'Home', path: '/' },
              { name: 'Trailer hire Inner West', path: '/trailer-hire-inner-west' },
            ]}
          />
          <p className="eyebrow">Pickup in {site.pickupSuburb}</p>
          <Lines as="h1" lines={['Trailer hire in', 'the Inner West.']} />
          <p className="lead hero__lead">
            Car, cage box and motorcycle trailers you collect in Haberfield, in Sydney’s Inner West. Book online, then
            pick up and return between {PICKUP_HOURS_TEXT}.
          </p>
        </div>
      </section>

      <FleetSection id="fleet" heading={['Trailers in', 'Haberfield.']} />

      <section className="section band">
        <div className="container">
          <div className="section__head split">
            <div>
              <p className="eyebrow">Nearby</p>
              <Lines as="h2" lines={['Close to home', 'in the Inner West.']} />
            </div>
            <p className="lead" style={{ color: 'var(--color-ink-2)' }}>
              The trailers are collected from Haberfield. That keeps pickup close for these neighbouring suburbs.
            </p>
          </div>
          <ul className="tags" aria-label="Suburbs near the Haberfield pickup">
            {NEARBY.map((suburb) => (
              <li key={suburb}>{suburb}</li>
            ))}
          </ul>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="section__head">
            <p className="eyebrow">Which trailer</p>
            <Lines as="h2" lines={['Pick by', 'the job.']} />
          </div>
          <ul className="tags" aria-label="Trailer pages">
            <li>
              <Link href="/trailers/car-trailer">Car trailer hire: a 2026 car carrier with winch and tilt</Link>
            </li>
            <li>
              <Link href="/trailers/tandem-cage-trailer">Cage and box trailer hire: house moves and tip runs</Link>
            </li>
            <li>
              <Link href="/trailers/motorcycle-trailer">Motorcycle trailer hire: road and dirt bikes</Link>
            </li>
          </ul>
          <div style={{ marginTop: 'var(--space-xl)' }}>
            <Reveal className="actions">
              <BookingLink />
              {site.phone && tel ? (
                <a href={tel} className="btn btn--ghost">
                  <PhoneIcon className="btn__icon" />
                  Call {site.phone}
                </a>
              ) : null}
            </Reveal>
          </div>
        </div>
      </section>
    </>
  );
}
