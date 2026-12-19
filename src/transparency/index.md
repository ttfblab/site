---
layout: layouts/base.njk
title: Transparency
description: How TTFBLab makes money, what we commit to, and what we never do.
---

# Transparency

This page is the standing disclosure: how money could reach this project,
and the commitments that keep that money from touching the measurements.
Point-of-use disclosures still appear next to any link that earns anything;
this page is the full version.

## Current programs

<table>
  <thead><tr><th>host</th><th>type</th><th>what we receive</th><th>terms</th><th>verified</th></tr></thead>
  <tbody>
  {% for p in programs.programs %}
    <tr>
      <td>{{ p.name }}</td>
      <td>{{ p.type }}</td>
      <td>{{ p.benefit }}</td>
      <td style="font-size:0.85rem">{{ p.terms }} <span class="dim">(source: {{ p.source }})</span></td>
      <td>{{ p.verified_at }}</td>
    </tr>
  {% else %}
    <tr><td colspan="5">No referral or affiliate programs.</td></tr>
  {% endfor %}
  </tbody>
</table>

<p class="dim" style="font-size:0.85rem">Terms are re-verified against the vendor's own program page or dashboard before a link goes live, and re-checked on a schedule afterwards. Aggregator claims don't count as verification. If a program changes its terms, this table and the point-of-use disclosure change with it.</p>

## What we commit to

- **Data decides the order, not money.** The results renderer has no code path that reads commission rates or link status when ordering or displaying measurements. Rankings sort on numbers; links attach to host names by a separate lookup afterward. A host with no program and a host with a generous one render identically except for the link chip.
- **The evidence repository stays link-free.** No affiliate URLs, no tracking parameters, no sponsored anything in the harness, the methodology, or the results files. The provenance chain is the product; contaminating it would be the one unrecoverable mistake.
- **The pessimistic case stays on the page.** Worst request, throttle cliffs, threshold breaches — always visible, never aggregated away. A host we link to gets the same treatment as one we don't. If that sentence ever stops being true, it's a bug worth an email.
- **Verified rates only.** We link programs whose terms we've read on the vendor's own pages, stamped with the verification date. If we haven't verified it, the host name renders without a link.
- **Corrections are public.** Results files are never edited after commit; a correction is a new file and the old one stays in git history.

## What we don't do

- No sponsored placement in results, no paid inclusion in the benchmark roster, no sponsored rankings. A host cannot buy its way into being measured, into a row order, or out of a bad number.
- No hidden monetization: every link that earns anything is marked at the point of use (`ref` / `aff`) with `rel="sponsored nofollow"`.
- No editorial for sale: Blabs posts and pages are written from the data or not at all. AI assistance in measurement and drafting is disclosed where platforms require it; claims are claim-checked before publication.

## Why this page exists

Most review sites sort by commission and disclose in a footer paragraph nobody reads. This site's entire value is that you don't have to take its word — so the commitments above are worded as things you can check: the
[evidence repo](https://github.com/ttfblab/benchmarks), the
[programs data file](https://github.com/ttfblab/site/blob/main/src/_data/programs.js),
and the pages are all public. Check them.
