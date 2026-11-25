# Website audit record

Status: **pending login.** On 2026-11-25 the site returned *"This site is currently private"*
(HTTP 401) for every URL, including `/`, `/shop`, `/wellness-collection` and `sitemap.xml`.
Public inspection isn't possible. Fill this in (or let Claude fill it in) from a logged-in browser.

| Item | Where to look | Finding |
|---|---|---|
| Squarespace version | Help → or any page's settings (7.1 has "Sections") | |
| Plan / billing | Settings → Billing | |
| Site visibility | Settings → Site availability | Private (observed) |
| Pages and navigation | Pages panel (Main / Footer / Not linked) | |
| Existing store page(s) and URL | Pages panel → Store pages | |
| Existing products (count, categories) | Commerce → Products | |
| Precision Peptide Pens content | Pages + Products | |
| Existing wellness pages | Pages panel | |
| Brand colors | Site Styles → Colors (record hex values) | |
| Fonts (heading / body / buttons) | Site Styles → Fonts | |
| Logo files | Header → Edit → Logo | |
| Button style (shape, fill, case) | Site Styles → Buttons | |
| Header layout (desktop / mobile) | Header → Edit | |
| Footer content | Footer → Edit | |
| Custom CSS (backed up? Y/N) | Website Tools → Custom CSS | |
| Code injection (backed up? Y/N) | Website Tools → Code Injection | |
| Payment processors connected | Commerce → Payments | |
| Checkout settings (express checkout, accounts, fields) | Commerce → Checkout | |
| Shipping options | Commerce → Shipping | |
| Taxes | Commerce → Taxes | |
| Customer notifications | Commerce → Customer notifications | |
| Policy pages present | Pages panel | |
| Booking system + URL | Scheduling or external | |
| Mobile check of existing pages | Editor mobile preview | |
| **Decision: Path A or Path B** | (IMPLEMENTATION.md §1) | |
