# Eo Aesthetics — Wellness Collection (`/wellness-collection`)

Mobile-first landing page and storefront, built entirely on native Squarespace Commerce.

## Status
| | |
|---|---|
| Live site changes | **None yet.** The site is set to Private and needs an owner login, which this cloud session can't do |
| Implementation package | **Complete.** Ready to build in about 60–90 minutes |
| Review prototype + screenshots | Complete. QA passed at 7 widths |
| Payments | Not yet verified on your account. Recommended setup in docs/PAYMENTS-AND-SHIPPING.md |
| Publication | Not published. The page is created **disabled** and with **search hiding** on |

## Contents
| File | Purpose |
|---|---|
| `docs/IMPLEMENTATION.md` | Step-by-step build: architecture, backup, page settings, sections, CSS install, eligibility, testing, rollback |
| `docs/AUDIT-RECORD.md` | Audit template (version, plan, products, styles, payments…) |
| `docs/PAYMENTS-AND-SHIPPING.md` | Apple Pay / PayPal / Venmo conditions, fees by plan, invoicing fallback, shipping inputs needed |
| `docs/OPERATIONS.md` | Managing products, inventory, orders, fulfillment and discounts without code |
| `docs/PRELAUNCH-CHECKLIST.md` | Your inputs, the test plan and launch steps |
| `squarespace/section-copy.md` | All page copy and SEO text, ready to paste |
| `squarespace/wellness-collection.css` | Source for the page-scoped CSS (the only file to edit) |
| `squarespace/page-header-injection.html` | Install version for Page Header Code Injection (generated) |
| `squarespace/custom-css-fallback.css` | Install version for Custom CSS on plans without code injection (generated) |
| `squarespace/anchor-code-block.html` | One-line jump target for "Explore the Collection" |
| `prototype/index.html` | Static review prototype. Uses Squarespace class names and the real CSS. Not for upload |
| `screenshots/` | `wellness-collection-390px-mobile.png`, `…-390px-first-screen.png`, `…-1440px-desktop.png`, and QA shots at the other widths |
| `tools/build_snippets.py` | Regenerates the install files from the CSS source |
| `tools/qa_prototype.js` | Playwright QA: horizontal scroll, clipping, touch targets, first-screen check, screenshots |
| `CHANGELOG.md` | What was done |

## Custom code summary
- **JavaScript:** none.
- **CSS:** about 80 lines, scoped to `body.view-list` on this page only. It sets no fonts or
  brand colors, so it inherits from Site Styles. Removing it returns the page to native styling.
- **HTML:** one hidden anchor `<div>` in a Code block.
