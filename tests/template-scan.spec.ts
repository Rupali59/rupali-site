import { test, expect } from '@playwright/test';
import { readdirSync, readFileSync, statSync, existsSync } from 'node:fs';
import { join } from 'node:path';

const DIST = join(process.cwd(), 'dist');
const TEXT = /\.(html|xml|txt|css|js|json|svg|webmanifest|map)$/i;

function walk(dir: string): string[] {
  return readdirSync(dir).flatMap((f) => {
    const p = join(dir, f);
    return statSync(p).isDirectory() ? walk(p) : [p];
  });
}

test('no template strings survive in dist/', () => {
  // Floor: the scan must provably be looking at the built site.
  const index = join(DIST, 'index.html');
  const blind = 'scan has gone blind';
  expect(existsSync(index), `dist/index.html missing: ${blind}`).toBe(true);
  expect(readFileSync(index, 'utf8'), `dist/index.html lacks the name: ${blind}`).toContain('Rupali Bhatnagar');

  const files = walk(DIST).filter((f) => TEXT.test(f));
  expect(files.length, `only ${files.length} text files scanned: ${blind}`).toBeGreaterThan(3);

  const hits: string[] = [];
  for (const f of files) {
    if (/Brittany|bchiang|Upstatement|Spotify|Halcyon/i.test(readFileSync(f, 'utf8'))) hits.push(f);
  }
  expect(hits, `template strings found in: ${hits.join(', ')}`).toEqual([]);
});
