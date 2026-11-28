# Wellness Collection — Squarespace build guide

Everything here is done in the Squarespace editor with native features. The only code is
optional page-scoped CSS (§7) and a one-line anchor (§5B). There is **no JavaScript**, no
external service and no new subscription.

Time to build: about 60–90 minutes once you are logged in.

---

## 1. Why this architecture

| Option evaluated (in your priority order) | Verdict |
|---|---|
| 1. Native Squarespace Commerce | **Used.** Products, prices, stock, categories, cart, checkout, orders and emails are all native. |
| 2. Native landing page + existing commerce | **Used.** The page *is* a native Store page with ordinary sections above and below the product grid. Squarespace 7.1 allows this ([Collection pages](https://support.squarespace.com/hc/en-us/articles/208216828-Collection-pages)). |
| 3. Limited page-specific CSS | **Optional polish** (≈80 lines, page-scoped, no fonts or colors hard-coded). |
| 4. Embedded ordering / invoicing | Not needed for eligible retail. Kept as a fallback only (see PAYMENTS-AND-SHIPPING.md §4). |
| 5. Custom code | Not used. |

Products appear on the page automatically from the store. Adding, editing, repricing or
selling out a product updates the page with no layout edits.

### Decision you make during the audit: Path A or Path B

Squarespace recommends **one** store page with categories
([Add products to your store](https://support.squarespace.com/hc/en-us/articles/205811338-Add-products-to-your-store)).

- **Path A (default): the Store page *is* `/wellness-collection`.** Use this if there is no
  existing store page, or the existing one is empty or unlinked. It gives the best mobile
  flow: tap **Add to cart** straight from the grid.
- **Path B: an existing linked shop already holds the products.** Don't duplicate them.
  Build `/wellness-collection` as a regular page using the same sections, and replace the
  product grid with **Product blocks**, one per product (they show quantity and Add to cart
  inline and pull live data from the store). The trade-off is that a new product needs one
  block added to the page. You could move products instead, but that changes existing site
  behavior and needs your explicit OK.

The rest of this guide assumes Path A. Path B differences are marked **[B]**.

---

## 2. Before you start: back up (5 min)

Do this before changing anything. Save everything into a dated note or file.

1. **Custom CSS:** go to Website → Website Tools → Custom CSS. Select all, copy, and save as
   `backup-custom-css-YYYY-MM-DD.css`. If it's empty, write "empty".
2. **Site-wide code injection:** go to Website → Website Tools → Code Injection. Copy the
   Header and Footer boxes into `backup-code-injection-YYYY-MM-DD.html`.
3. **Store settings:** take screenshots of Commerce → Payments, Shipping, Checkout and
   Taxes. Nothing in this guide changes them without your approval, but the screenshots are
   your before-state.
4. **Site Styles:** take a screenshot of Site Styles → Colors and Fonts.

Rollback is in §10.

---

## 3. Audit (15 min) — record answers in `docs/AUDIT-RECORD.md`

This could not be done remotely because the site is set to **Private**: every URL returns
401 to anyone who isn't logged in. It must be done logged in. The record template lists each
item: version, plan, pages, navigation, existing shop pages and products, Precision Peptide
Pens content, categories, fonts and colors, logo, buttons, header and footer, custom CSS and
code injection, payment processors, checkout, shipping, policies, and booking.

The five answers that steer the build:

1. **Version:** check Settings → Website → (look for "7.1" in the help panel). New sites
   are 7.1. This guide is written for 7.1.
2. **Plan:** check Settings → Billing. Code injection (for the CSS) needs Core, Plus,
   Advanced or a legacy Business/Commerce plan. On Basic, use the Custom CSS fallback.
3. **Existing store page?** This decides Path A or Path B (§1).
4. **What exactly are the Precision Peptide Pens?** See §8. This decides whether they can
   be sold online.
5. **Booking system:** is it Squarespace Scheduling or an external link (Vagaro, Boulevard,
   GlossGenius, Calendly…)? You need its URL for §5E.

---

## 4. Create the page (Path A)

1. Pages → **+** under **Not linked** → **Store** → choose a blank or "Store: Grid" layout.
2. Page settings → **General**:
   - Page title: `Wellness Collection`
   - Navigation title: `Wellness Collection`
   - **Enable page: OFF.** Disabled pages can't be seen by visitors or search engines, but
     you can still edit them while logged in
     ([Enabling and disabling pages](https://support.squarespace.com/hc/en-us/articles/206543067-Enabling-and-disabling-pages)).
     "Not linked" alone does **not** make a page private.
   - Optional, for sharing a preview with a reviewer once the site itself is public:
     re-enable the page and set a **Page password** instead.
3. Page settings → **URL slug:** `wellness-collection`.
4. Page settings → **SEO:**
   - SEO title: `Wellness Collection | Eo Aesthetics`
   - SEO description: see `squarespace/section-copy.md` (revise to final content before launch)
   - **Hide page from search results: ON** during development.
5. Page settings → **Social image:** leave empty until a final brand image is chosen (pre-launch).

**[B]** Use a regular **Blank** page instead of a Store page. All the settings above are the same.

---

## 5. Build the sections (top to bottom)

All copy is in `squarespace/section-copy.md`, ready to paste.

### A. Header — no work
The existing global header appears automatically, with your logo, navigation and the cart
icon (shown whenever commerce is on). Don't create a second header. If the mobile header
feels tall, check Header → Edit → Mobile styles. That's a **site-wide** change, so ask first.

### B. Introduction (section above the products)
1. Edit page → **Add Section** above the product grid → blank section.
2. Section settings: **Height: Small**. Color theme: your lightest (ivory) theme.
3. Add a **Text block** with the Eyebrow (style: Paragraph 3, or whichever small-caps style
   your site uses for labels), the Heading (Heading 1) and the supporting text (Paragraph 2).
4. Add a **Button block** labelled `Explore the Collection` that links to `#wc-shop`.
   Use the primary button style.
5. Add a **Code block** at the very bottom of this section and paste
   `squarespace/anchor-code-block.html`. This is the scroll target for the button.
   (Code blocks are available on Core and above.)
6. On mobile, keep this section short so the first products show on the first screen. The
   prototype puts them about 456px down on a 390×844 phone.

### C. Categories (native)
1. Commerce → Products → **Categories:** create only categories that will actually contain
   approved products, such as `Accessories` and `Beauty & Skincare`. Only add
   `Precision Peptide Pens` once §8 is resolved.
2. Assign each product to its category in the product editor.
3. In the store section's settings, turn **category navigation** on. Squarespace builds the
   links automatically and filters the grid without leaving the page. You can rename, add or
   remove categories in Commerce with no page edits.
4. "Wellness Consultations" is **not** a store category. Consultations are handled by the
   booking section (E), which keeps services and clinical offerings out of the cart.

### D. Product grid (native)
Site Styles → **Store → Product: Layout** (or **Products** on classic store pages):

| Setting | Value | Why |
|---|---|---|
| Columns, mobile | **2** | Two-column phone grid, as in the prototype |
| Columns, desktop | **3** | Balanced with 4–12 products; use 4 if you have more than 12 |
| Image aspect ratio | **1:1 (square)** | Least scrolling, and consistent if photos are shot square |
| Show price | On | |
| **Add to cart button on store page** | **On** | Buy straight from the grid |
| Quick view | Off | 7.1 offers it only on product pages, and never on mobile |
| Show "Sold out" / limited availability label | On | Accurate stock status |

How the grid **Add to cart** behaves (this is native Squarespace behavior, not something added here):
- **No variants or one variant option:** a dropdown (if needed) appears, then Add to cart.
- **Two or more variant options:** the button reads **View options** and opens the product page.
- Quantity is adjusted in the cart, or on the product page. Squarespace doesn't show a
  quantity field on the grid. Customers order 1 per tap and change the quantity in the cart.

**[B]** For each product, add a **Product block**, set its layout to show the image, title,
price, quantity and Add to cart button, and arrange the blocks in a two-column mobile grid.

### E. Personalized Wellness (section below the products)
1. Add a section below the products. Use a subtly different color theme, such as off-white,
   to set it apart from retail.
2. Text: Eyebrow, Heading `Personalized Wellness`, and the supporting copy, all from section-copy.md.
3. Button: `Book a Consultation` linking to your **existing** booking page or URL (from
   audit item 5).
4. Add the short clinical-distinction note from section-copy.md. Don't list prescription or
   restricted products here with prices or purchase buttons.
5. Under the button, add the text link `Existing patient? Sign in to the Patient Portal →`.
   Sign-in, the patient portal and clinician notifications are covered in
   **ACCOUNTS-AND-NOTIFICATIONS.md**.

### F. Payment line
Add a short section (Height: Small) with a single small text line. Include **only** the
payment methods verified as live in Commerce → Payments (see PAYMENTS-AND-SHIPPING.md).
Plain text, not logos, keeps it understated and avoids trademark questions.

### G. Footer — check, don't rebuild
The global footer appears automatically. Confirm it links to Contact, Shipping, Returns,
Privacy and Terms. If any of those pages doesn't exist yet, it needs your policy text first
(see PRELAUNCH-CHECKLIST.md). Don't invent policy text.

---

## 6. Placeholder products (only if real product data isn't ready)

To check the layout without exposing anything:
- Create products named `Placeholder 1`, `Placeholder 2`, and so on, with **no price claims
  in the description** and **stock = 0**. Squarespace then shows them as **Sold out**, and
  they can't be added to the cart.
- Delete or hide them before the page is enabled. They're listed in the pre-launch checklist.

Use your real existing products and photos wherever they already exist in Commerce. Don't
recreate products that already exist.

---

## 7. Install the page-scoped CSS (optional, 3 min)

**Preferred, on Core or higher:** Wellness Collection → Page settings → **Advanced** → **Page Header
Code Injection**. Paste the whole of `squarespace/page-header-injection.html`, then save.
- This loads on this page only. Every rule also starts with `body.view-list`, so the
  product detail pages and checkout keep their native styling.

**Fallback, any plan:** add `squarespace/custom-css-fallback.css` to the **end** of Website Tools →
Custom CSS, after swapping in the page's collection ID (the instructions are at the top of
the file).

What it does: compact intro spacing, a wrapping row of category tabs with 44px touch targets,
readable product names and prices on two-column phones, and full-width 44px grid buttons. It
sets no font families and no brand colors, so everything still follows Site Styles.

**Selector check (2 min, while logged in):** open the page and right-click a category link →
**Inspect**. Confirm the class names `nested-category-tree-wrapper`, `product-list-item`,
`product-list-item-title` and `product-list-item-price` exist. If Squarespace has renamed
one, that rule simply doesn't apply and nothing breaks. Tell me the new name and I'll update
the source file.

To edit the CSS later, change only `squarespace/wellness-collection.css`, then run
`python3 tools/build_snippets.py` to regenerate both install files.

---

## 8. Product eligibility — Precision Peptide Pens (decision needed)

Online retail sale is enabled **only** for products confirmed eligible. Until then, Precision
Peptide Pens products stay off the page, or appear as "Sold out" or inquiry-only, and are
directed to consultation.

- **Empty or reusable pen devices, needles, cases or accessories:** usually ordinary retail.
  Confirm with your payment processor that the category is allowed, then sell normally.
- **Pens pre-filled with a peptide or any drug substance**, including compounded or
  "research use only" products: these are drugs. Selling them to consumers without a
  prescription and licensed dispensing is generally unlawful in the US. Payment processors
  restrict or prohibit these sales: Stripe lists mislabeled research chemicals as prohibited
  and requires prior approval for restricted categories
  ([Stripe restricted businesses](https://stripe.com/legal/restricted-businesses)), and
  Squarespace may remove products it considers unlawful or hazardous
  ([Product Specific Terms](https://www.squarespace.com/product-specific-terms)). A password,
  hidden page or "research use only" disclaimer does not make the sale compliant. Handle these
  through the consultation path, with your licensed clinical and pharmacy workflow, after
  advice from your healthcare regulatory counsel.

This is not legal advice. It's the minimum guardrail needed to build the page safely.

---

## 9. Test (logged in, before approval)

Test with the page enabled under a **page password**, or while the whole site is still
Private. Use the checklist in `PRELAUNCH-CHECKLIST.md` §B. It covers widths from 320 to
1440 (open the page on your phone, and use the editor's mobile preview), category filtering,
add to cart, variants, sold out, cart quantities, checkout up to the payment step, booking
link, and footer links.

**Never complete a real purchase while testing.** To test the payment step without charging
anyone, use a **100%-off discount code** limited to one use. Squarespace still sends the
confirmation emails and adjusts inventory. Afterwards, restock the item manually and delete
the code.

---

## 10. Rollback

| To undo… | Do this |
|---|---|
| The whole page | Pages → Wellness Collection → disable it, or delete it. Nothing else on the site depends on it. |
| The page CSS | Delete the contents of the page's Page Header Code Injection, or delete the START…END block from Custom CSS. |
| Custom CSS / code injection | Paste back the backup files from §2. |
| Categories created | Commerce → Categories → delete. Products stay in place, just uncategorized. |
| Placeholder products | Delete them. |
| Site-wide settings | None are changed by this guide without your separate approval. |
