// Entry program for the make.fun bounty "Boost make.fun's newest posts on X"
// (slug: boost-x-daily-20261207-2000).
//
// What this program does, and all it has to do:
//   1. Reads POSTS.json from the repository root (the bot directory).
//   2. Checks that it holds a "posts" list of X post addresses.
//   3. Copies POSTS.json, byte for byte, into the output directory as
//      POSTS.json, then exits with code 0.
//
// The posts themselves are the entry; nothing this program writes is scored.
// It uses only the Node.js standard library, needs no network, reads no
// environment secrets, and writes the same bytes on every run.
//
// Local run (outside the grader's container):
//   mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts

import { copyFileSync, mkdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';

const botDir = process.env.MAKEFUN_BOT_DIR ?? '/bot';
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

const sourcePath = join(botDir, 'POSTS.json');
const targetPath = join(outputDir, 'POSTS.json');

function fail(message: string): never {
  console.error(`main.ts: ${message}`);
  process.exit(1);
}

// Read and sanity-check the list before copying, so a broken POSTS.json
// fails loudly here instead of silently handing in the wrong file.
let parsed: unknown;
try {
  parsed = JSON.parse(readFileSync(sourcePath, 'utf8'));
} catch (err) {
  fail(`POSTS.json could not be read or parsed: ${(err as Error).message}`);
}

const posts = (parsed as { posts?: unknown }).posts;
if (!Array.isArray(posts) || posts.length < 1 || posts.length > 4) {
  fail('POSTS.json must hold a "posts" list of 1 to 4 post addresses');
}
for (const post of posts) {
  if (typeof post !== 'string' || !/^https:\/\/(x|twitter)\.com\/[^/]+\/status\/\d+$/.test(post)) {
    fail(`not an X post address: ${String(post)}`);
  }
}

mkdirSync(outputDir, { recursive: true });
copyFileSync(sourcePath, targetPath);

// The grader runs this program twice and expects the same bytes both
// times, so confirm the copy landed exactly as the source reads.
const sourceBytes = readFileSync(sourcePath);
const copiedBytes = readFileSync(targetPath);
if (!sourceBytes.equals(copiedBytes)) {
  fail('the copied POSTS.json differs from the repository POSTS.json');
}
