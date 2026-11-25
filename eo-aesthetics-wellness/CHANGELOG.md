# Change log

## 2026-11-25 — session 1
**Changes to the live Squarespace site: none.** The site is Private, and no logged-in browser was available.

- Tried to inspect https://dinosaur-coyote-nwb4.squarespace.com/. Every URL returned 401
  "This site is currently private" (including /config → login redirect). No authentication
  was attempted or bypassed.
- Checked current Squarespace help documentation for store-page sections, grid add-to-cart
  behavior, Apple Pay/PayPal/Venmo conditions, fees by plan, page disable/password/noindex
  and code-injection plan requirements.
- Chose the architecture: a native Store page at /wellness-collection with native sections,
  no JavaScript and optional page-scoped CSS (docs/IMPLEMENTATION.md).
- Wrote `squarespace/wellness-collection.css` (source) and generated the
  `page-header-injection.html` and `custom-css-fallback.css` install variants, plus a
  one-line anchor code block.
- Built a review prototype (`prototype/index.html`) that uses Squarespace 7.1 class names and
  loads the real CSS unchanged.
- QA at 320/375/390/430/768/1024/1440 px: no horizontal scroll, no off-screen or clipped
  content, all mobile controls at least 44×44 px, and text contrast of 4.92:1 or higher.
  The first products start about 456 px down on a 390×844 phone.
- Fixes from QA: category and footer links given a minimum width of 44 px; small labels
  enlarged to 11 px; product images switched from 4:5 to 1:1 to reduce scrolling.
- Wrote the payments/fees/shipping analysis, the operations guide, the pre-launch checklist
  and the audit record template.
