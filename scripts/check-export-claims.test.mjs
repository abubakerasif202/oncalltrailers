import assert from 'node:assert/strict';
import { mkdtemp, mkdir, rm, writeFile } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import path from 'node:path';
import test from 'node:test';
import { scanExport, scanHosts, scanWidgetIsolation } from './check-export-claims.mjs';

async function site(pages) {
  const root = await mkdtemp(path.join(tmpdir(), 'claims-'));
  for (const [name, html] of Object.entries(pages)) {
    await mkdir(path.dirname(path.join(root, name)), { recursive: true });
    await writeFile(path.join(root, name), html);
  }
  return root;
}

test('passes clean pages', async () => {
  const root = await site({ 'index.html': '<title>On Call</title><main><p>Hire a trailer is $83.86 total per day for a short hire. Roadside assistance by NRMA. 2,000 kg ATM.</p></main>' });
  try { assert.deepEqual(await scanExport(root), []); } finally { await rm(root, { recursive: true }); }
});

test('flags demo copy, prices, access and compliance claims in text, meta and JSON-LD', async () => {
  const root = await site({
    'index.html': '<meta name="description" content="Demo reference pricing"><p>From $5 per hour. 24/7 PIN lockbox. 100% ADR compliant.</p>',
    'faq/index.html': '<script type="application/ld+json">{"text":"Full insurance and GPS tracking included"}</script>',
    'a.html': '<script>var x="demo $5"</script><p>fine</p>',
  });
  try {
    const rules = new Set((await scanExport(root)).map((f) => f.rule));
    for (const rule of ['demo', 'reference pricing', 'unapproved prices', '24/7 access', 'smart lockbox / PIN', 'ADR / RMS claims', 'protection claims']) {
      assert.ok(rules.has(rule), `expected ${rule}`);
    }
    assert.equal((await scanExport(root)).some((f) => f.file === 'a.html'), false, 'scripts are not visible text');
  } finally { await rm(root, { recursive: true }); }
});

test('widget isolation flags provider traces in pages and bundles but not clean exports', async () => {
  const dirty = await site({
    'book.html': '<main><p>ok</p></main>',
    '_next/static/chunk.js': 'load("https://book.lockii.app/widget.js")',
    'x/index.html': '<lockii-browse></lockii-browse>',
  });
  const clean = await site({ 'index.html': '<main>Hire a trailer</main>', '_next/a.js': 'console.log(1)' });
  try {
    const files = (await scanWidgetIsolation(dirty)).map((f) => f.file.replaceAll('\\', '/')).sort();
    assert.deepEqual(files, ['_next/static/chunk.js', 'x/index.html']);
    assert.deepEqual(await scanWidgetIsolation(clean), []);
  } finally { await rm(dirty, { recursive: true }); await rm(clean, { recursive: true }); }
});

// GSC property and Vercel primary domain are the apex host; www 308s to it. Canonicals, og:url,
// JSON-LD and the sitemap must name the apex host, and every indexable page needs its own canonical.
test('host check flags www URLs and indexable pages without an apex canonical', async () => {
  const dirty = await site({
    'index.html': '<title>Home</title><meta property="og:url" content="https://oncalltrailers.com.au">',
    'faq.html': '<link rel="canonical" href="https://www.oncalltrailers.com.au/faq"/>',
    'sitemap.xml': '<urlset><url><loc>https://www.oncalltrailers.com.au</loc></url></urlset>',
  });
  const clean = await site({
    'index.html': '<link rel="canonical" href="https://oncalltrailers.com.au"/>',
    'faq.html': '<link rel="canonical" href="https://oncalltrailers.com.au/faq"/>',
    'book.html': '<meta name="robots" content="noindex, nofollow"/>',
    '404.html': '<title>Not found</title>',
    '_not-found.html': '<title>Not found</title>',
    'sitemap.xml': '<urlset><url><loc>https://oncalltrailers.com.au/faq</loc></url></urlset>',
  });
  try {
    const found = (await scanHosts(dirty)).map((f) => `${f.file.replaceAll('\\', '/')}:${f.rule}`).sort();
    assert.deepEqual(found, ['faq.html:non-canonical host', 'index.html:missing apex canonical', 'sitemap.xml:non-canonical host']);
    assert.deepEqual(await scanHosts(clean), []);
  } finally { await rm(dirty, { recursive: true }); await rm(clean, { recursive: true }); }
});
