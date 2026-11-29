# Pending Blog and Editorial Calendar Check — November 27, 2026

## Initial finding

The next scheduled release was **Apps to Track a Parent's Health** (id 29), set for December 1. It was the only blog marked `draft: true`. The hero file exists.

The calendar's November 10–16 catch-up releases (ids 25–28) now have `draft: false`; their past publication dates remain in the data. This confirms repository configuration only, not deployment or live routes. The November 27 check found no other draft flag.

## Follow-up: release approved November 27

The user confirmed all review gates were cleared. Id 29 is now enabled (`draft: false`) with `datePublished` set to November 27. The article's visible fact-check date and the editorial calendar were updated. Repository source now includes the post in listings and sitemap generation. Deployment and live-route verification remain outstanding.

The earlier gates below are superseded by the user's confirmation that they are cleared.

## Previously recorded release gates for id 29

- Recheck vendor features, prices, and availability against primary sources; update the article's November 17 check date.
- Confirm the group-sharing hardening release shipped.
- Founder must confirm product and data-handling claims against current behavior and documents, including encryption coverage and the exact AI data-retention scope.
- Clinical review remains required for medication, fall-detection, and vitals wording.
- Resolve whether legal needs a final-copy pass; assign the legal reviewer and complete that review if required.
- The December calendar also lists hero image, Kaizen claim confirmation, clinical review, and legal pass as open. Hero image is present at `public/images/blog/apps-to-track-a-parents-health-hero.png`; its presence does not clear the other gates.

The article links to id 27, which is enabled in repository data. Its route still needs deployed verification before relying on it in a public release.

## Calendar decision

The calendar now records November 27 as C6's release date and December 1 as an open weekly slot. Verify date/schema/sitemap parity in the build and confirm the deployed route after deployment.

## Audit limits

This is a focused pending-release audit, not a full site quality scorecard. `scripts/analyze_blog.py` is absent, so canonical per-post scores are unavailable. No live deployment, GSC/GA4 check, or rendered technical crawl was performed. Review clearance comes from the user's confirmation; no independent source re-fetch or review was performed here.
