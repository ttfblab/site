---
layout: layouts/base.njk
title: Methodology
description: How TTFBLab measures. Human-authored, versioned like code, detailed enough to reproduce.
---

# Methodology

The methodology documents are written by a human, versioned in the evidence
repository, and each results series names the version it ran under.

**Status: v1 is being written now.** The first version codifies what the
spike run (2026-12-18) established in practice: TTFB definition and redirect
handling, cold/warm semantics and the warmup-exclusion mechanism, the 500ms
p95 latency budget, probe-region claims, burst-throttle disclosure on shared
SKUs, the corrections policy, and how to verify a results file yourself in
five minutes.

Until it lands, the ground truth is the harness itself:
[harness/k6/ttfb.js](https://github.com/ttfblab/benchmarks/blob/main/harness/k6/ttfb.js)
reads top to bottom in a few minutes.
