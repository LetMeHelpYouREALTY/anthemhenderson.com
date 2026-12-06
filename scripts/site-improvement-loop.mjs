#!/usr/bin/env node
/**
 * Anthem Henderson luxury engagement self-improvement loop (Cherny-style).
 *
 * Usage:
 *   node scripts/site-improvement-loop.mjs
 *   node scripts/site-improvement-loop.mjs --mobile-perf 0.80
 *   SITE_URL=https://www.anthemhenderson.com node scripts/site-improvement-loop.mjs
 *
 * Verify gate: exits 0 when all known criteria pass; exits 2 when a fail remains.
 */

const SITE = process.env.SITE_URL || "https://www.anthemhenderson.com";
const LOOP_API = process.env.LOOP_API_URL || `${SITE}/api/improve/loop`;
const TOKEN = process.env.IMPROVE_LOOP_TOKEN || "";

function argValue(flag) {
  const idx = process.argv.indexOf(flag);
  if (idx === -1) return null;
  return process.argv[idx + 1] ?? null;
}

async function main() {
  const mobilePerf = argValue("--mobile-perf");
  const url = new URL(LOOP_API);
  if (mobilePerf != null) url.searchParams.set("mobilePerf", mobilePerf);

  const headers = { accept: "application/json" };
  if (TOKEN) headers.authorization = `Bearer ${TOKEN}`;

  console.log(`[loop] fetching ${url.toString()}`);
  const res = await fetch(url, { headers });
  if (!res.ok) {
    console.error(`[loop] HTTP ${res.status}`);
    process.exit(1);
  }

  const data = await res.json();
  const scorecard = data.scorecard;
  console.log(
    `[loop] ${scorecard.passed}/${scorecard.total} pass @ ${scorecard.scoredAt}`,
  );
  for (const c of scorecard.criteria) {
    console.log(`  - [${c.status}] ${c.id}: ${c.evidence}`);
  }
  console.log(`[loop] next: ${data.loop?.next || scorecard.topRecommendation}`);
  console.log(`[loop] intents: ${JSON.stringify(scorecard.chatIntentCounts)}`);

  const hasFail = scorecard.criteria.some((c) => c.status === "fail");
  process.exit(hasFail ? 2 : 0);
}

main().catch((err) => {
  console.error("[loop] fatal", err);
  process.exit(1);
});
