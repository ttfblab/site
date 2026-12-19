// Monetization data layer. Results rendering never reads this file to decide
// ORDER or CONTENT — it only attaches (possibly) a link to a host name.
// ranking = data, links = lookup. Keep it that way.
//
// Types:
//   affiliate — cash commission on sale. Disclosed as commission.
//   referral  — platform credit on signup (e.g. Fly give/get). Disclosed as
//               account credit, not money — materially different incentive,
//               materially different sentence.
//   none      — checked, no program exists. Said out loud.
//
// Rules: link only programs whose terms were read on the vendor's own
// page/dashboard; stamp verified_at + source; aggregator hearsay does not
// count as verification. Links never enter the benchmarks evidence repo.

export default {
  programs: [
    {
      match: /^flyio/,
      name: "fly.io",
      type: "referral",
      // Tom's link from https://fly.io/user/referrals (fly.io/r/<code>).
      // Until it is filled in, the host name renders unlinked.
      url: process.env.FLY_REFERRAL_URL || "",
      terms:
        "give $20 / get $20 in Fly.io account credit; our $20 posts after the referred account's first paid invoice of $5 or more; max 5 referral credits per month; credit expires after 12 months",
      benefit: "platform account credit, not money",
      verified_at: "2026-12-18",
      source: "fly.io changelog 2026-12-02 + referrals dashboard",
    },
  ],
};
