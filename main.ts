// main.ts — entrypoint for the boost-x-daily-20261129-2300 entry.
//
// The entry itself is four quote posts on X (see POSTS.json). All this
// program does is hand that list to the grader: it copies POSTS.json
// from the repository root into the output directory and exits 0.
//
// It reads nothing outside the repository, touches no network and no
// clock, so two runs always write the same bytes.

import { copyFileSync, existsSync, mkdirSync, readFileSync } from "node:fs";
import { join } from "node:path";

const botDir = process.env.MAKEFUN_BOT_DIR ?? "/bot";
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

const source = join(botDir, "POSTS.json");

if (!existsSync(source)) {
  console.error(`POSTS.json not found at ${source}`);
  process.exit(1);
}

const parsed: unknown = JSON.parse(readFileSync(source, "utf8"));

if (
  typeof parsed !== "object" ||
  parsed === null ||
  !Array.isArray((parsed as { posts?: unknown }).posts) ||
  (parsed as { posts: unknown[] }).posts.length === 0
) {
  console.error('POSTS.json must hold a non-empty "posts" array');
  process.exit(1);
}

const posts = (parsed as { posts: unknown[] }).posts;

// Each entry must be an address of one of our own X posts, of the form
// https://x.com/<handle>/status/<digits> (twitter.com accepted too).
// A mistyped address is caught here, with the offending entry named,
// instead of silently copying a list the gate would refuse.
const statusUrl = /^https:\/\/(www\.|mobile\.)?(x|twitter)\.com\/[^/]+\/status\/\d+$/;
for (const entry of posts) {
  if (typeof entry !== "string" || !statusUrl.test(entry)) {
    console.error(`POSTS.json holds an entry that is not an X post URL: ${String(entry)}`);
    process.exit(1);
  }
}

mkdirSync(outDir, { recursive: true });
copyFileSync(source, join(outDir, "POSTS.json"));
