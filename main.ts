// Entry for makefun-x-reposts-02 (Node 22, standard library only).
// The program's only job is to carry POSTS.json into the output directory,
// where the house gate reads the list of my entrant's X posts and scores
// their reposts, quotes and likes. The posts themselves are the entry:
// each one is a quote of, or a direct reply to, a different post from
// make.fun's own account, all from one public account, with make.fun or
// @makefunai and the entrant's play code in each post's own words. Nothing
// this program prints or writes about the posts is scored; the score comes
// entirely from what X reports for those posts after the final lock.
//
// Run locally to sanity-check the copy:
//   mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts

import { copyFileSync, mkdirSync } from 'node:fs';
import { join } from 'node:path';

const BOT_DIR = process.env.MAKEFUN_BOT_DIR ?? '/bot';
const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

mkdirSync(OUTPUT_DIR, { recursive: true });
try {
  copyFileSync(join(BOT_DIR, 'POSTS.json'), join(OUTPUT_DIR, 'POSTS.json'));
} catch (err) {
  console.error(`POSTS.json could not be copied from ${BOT_DIR}: ${(err as Error).message}`);
  process.exit(1);
}
