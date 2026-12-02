// Facts below are taken from the owner's own page for this trailer on Local Trailer Hire (retrieved 2026-12-03).
// Source: https://www.localtrailerhire.com.au/l/2026-16x66-car-carrier-trailer-haberfield/6af149d6-c28e-4d93-9d47-8cb6cb5fd7ac
// The listing names Haberfield as the pickup suburb and gives the pick-up hours used site-wide. Its three reviews belong
// to the platform, so none are copied here. Re-check against the source if anything changes.
import { PLATFORM, type RateTier } from '@/data/listing';

export const CAR_LISTING_NAME = '2026 16x6.6 Car Carrier Trailer';
export const CAR_LISTING_URL = `${PLATFORM}/l/2026-16x66-car-carrier-trailer-haberfield/6af149d6-c28e-4d93-9d47-8cb6cb5fd7ac`;

/** The listing's headline price is the short-hire total; the others apply only to longer hires. */
export const carRates: readonly RateTier[] = [
  { label: 'Short hire', perDay: 107.82, basis: 'total per day' },
  { label: '4+ day hire', perDay: 101.83, basis: 'per day' },
  { label: '7+ day hire', perDay: 95.84, basis: 'per day' },
];

export const carSpecTable: readonly (readonly [string, string])[] = [
  ['Size', '16\' x 6\'6" (4.8 m x 1.95 m)'],
  ['Payload', '2,440 kg (carry capacity)'],
  ['Tare', '1,060 kg'],
  ['ATM', '3,500 kg'],
  ['Brakes', 'Electric, with a portable Elecbrakes controller'],
  ['Connector', '7-pin flat'],
  ['Manufactured', '2026'],
];

export const carFeatures = [
  '12,000 lb electric winch',
  'Loading ramps',
  'Tilt function for low-clearance vehicles',
  'Straps and tie-downs',
  'Electric brakes with a portable Elecbrakes controller',
  'Toolbox',
  'Jockey wheel and spare wheel',
] as const;

export const carUses = ['Transporting a vehicle', 'Low-clearance vehicles (tilt function)', 'Large machinery'] as const;
