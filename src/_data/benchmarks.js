// Build-time data: results pinned to a specific benchmarks commit.
// The printed SHA in the footer is the evidence version this build consumed.
// Bump BENCHMARKS_SHA (or set the env var) when new results land.

const BENCHMARKS_SHA =
  process.env.BENCHMARKS_SHA ||
  "e6d09ad63a27f48ea80a118e8682a035da67a20d";

const BASE = `https://raw.githubusercontent.com/ttfblab/benchmarks/${BENCHMARKS_SHA}`;

export default async function () {
  const files = ["spike-0001-cold.json", "spike-0001-warm.json"];
  const out = { sha: BENCHMARKS_SHA, results: [], fetched_at: new Date().toISOString() };
  for (const f of files) {
    const url = `${BASE}/results/2026-12-18/${f}`;
    const res = await fetch(url);
    if (!res.ok) throw new Error(`fetch failed ${res.status}: ${url}`);
    const doc = await res.json();
    doc._file = f;
    out.results.push(doc);
  }
  return out;
}
