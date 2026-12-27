import { readFileSync, readdirSync } from 'node:fs';
import { expect, test } from 'vitest';

test('the public redirect covers both the home page and deep links without serving research data', () => {
  const origin = 'https://ai-policy-atlas-preview.vercel.app';
  const directory = 'ops/preview-redirect';
  expect(readdirSync(directory).sort()).toEqual(['index.html', 'vercel.json']);
  const config = JSON.parse(readFileSync(`${directory}/vercel.json`, 'utf8'));
  expect(config.redirects).toEqual([
    { source: '/', destination: `${origin}/`, permanent: false },
    { source: '/:path*', destination: `${origin}/:path*`, permanent: false },
  ]);
  const landing = readFileSync(`${directory}/index.html`, 'utf8');
  expect(landing).toContain(`href="${origin}/"`);
  expect(landing).toContain('content="noindex"');
});
