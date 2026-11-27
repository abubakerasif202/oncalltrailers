# On Call Trailers: external branding checklist

The website now uses the official blue and silver circular logo. The platforms below are outside this repository and
were **not** updated: no account access was used. Use the black-square logo for profile photos: the transparent
logo's white outer ring disappears on white backgrounds. Each row lists the file to upload and the size that platform expects.
All files are in `public/brand/` and are also served from `https://www.oncalltrailers.com.au/brand/` once deployed.

| Platform | What to update | File to upload | Size |
| --- | --- | --- | --- |
| Google Business Profile (also shown on Google Maps) | Logo | `oncall-trailers-logo-on-black.png` | 1200 × 1200 (min 250 × 250) |
| Google Business Profile | Cover photo | `oncall-trailers-social.jpg` | 1200 × 630 (Google crops to 16:9) |
| Local Trailer Hire listings (cage and motorcycle trailers) | Owner / business logo | `oncall-trailers-logo-on-black.png` | 1200 × 1200 |
| Lockii (if a business logo is shown on the booking page) | Business logo | `oncall-trailers-logo-on-black.png` | 1200 × 1200 |
| Instagram @oncalltrailers_ | Profile photo (shown as a circle) | `oncall-trailers-logo-on-black.png` | 1200 × 1200 (min 320 × 320) |
| Facebook page | Profile picture | `oncall-trailers-logo-on-black.png` | 1200 × 1200 |
| Facebook page | Cover photo | `oncall-trailers-social.jpg` | 1200 × 630 |
| WhatsApp Business | Profile photo | `oncall-trailers-logo-on-black.png` | 1200 × 1200 (min 640 × 640) |
| Email signature | Logo | `favicon-192x192.png` or `oncall-trailers-logo.png` | Display at 64–96 px wide |
| Business directories (Yellow Pages, True Local, etc.) | Logo | `oncall-trailers-logo-on-black.png` | 1200 × 1200 |

## After the site is deployed

- Refresh link previews: Facebook Sharing Debugger (`https://developers.facebook.com/tools/debug/`) and LinkedIn Post
  Inspector, using `https://www.oncalltrailers.com.au/`. The social image uses a new file name, so previews pick it up
  once re-scraped.
- Google Search Console: request indexing of the home page so the new logo in the structured data is re-read.
- Old URLs `/logo.png`, `/og.jpg` and `/favicon.ico` now serve the new artwork, so older links show the new brand.

## Not applicable to this repository

The website has no splash or loading screen, checkout, invoice, receipt or email templates; booking and payment run on
Local Trailer Hire and Lockii. Their branding is managed in those platforms (see the table above).

## Known remaining old branding

The trailer photographs and renders in `public/images/trailers/` and `src/assets/hero-harbour.webp` show the previous
"ON CALL TRAILERS" decal on the trailer sides. That decal is part of the photos, so it can only change with new photos
or re-rendered images (and new decals on the trailers themselves).

## Brand assets

| File | Size | Use |
| --- | --- | --- |
| `oncall-trailers-original.jpg` | 1254 × 1254 | Master artwork, unchanged |
| `oncall-trailers-logo.png` / `.webp` | 1024 × 1024 | Full logo, transparent outside the ring |
| `oncall-trailers-logo-on-black.png` | 1200 × 1200 | Profile uploads: logo on carbon black, so the white ring stays visible on white pages |
| `oncall-trailers-icon.png` | 512 × 512 | Square icon, transparent |
| `oncall-trailers-social.jpg` | 1200 × 630 | Open Graph and Twitter/X card |
| `apple-touch-icon.png` | 180 × 180 | iOS home screen (black background) |
| `favicon-16x16.png`, `favicon-32x32.png`, `favicon-48x48.png` | 16–48 | Simplified small-size symbol |
| `favicon-192x192.png`, `favicon-512x512.png` | 192, 512 | Android and PWA icons |
| `maskable-192x192.png`, `maskable-512x512.png` | 192, 512 | Android adaptive icons (safe-zone padded) |
| `favicon.ico` | 16, 32, 48 | Browser tab |

Header (168 px) and footer (384 px) logo files live in `src/assets/` so Next.js fingerprints them.

Brand colours: electric blue `#009cfc`, deep blue `#0070b8`, carbon `#050505`, silver `#c0c7ce`, gunmetal `#1c2229`,
white `#ffffff` (defined in `src/styles/tokens.css` and `src/data/brand.ts`).
