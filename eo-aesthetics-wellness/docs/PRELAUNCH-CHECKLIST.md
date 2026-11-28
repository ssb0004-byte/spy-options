# Pre-launch checklist

## A. Your decisions and inputs (blocking)
- [ ] **Precision Peptide Pens:** what exactly they are (empty or reusable device vs. pre-filled
      with a substance) and whether they're eligible for online retail. See IMPLEMENTATION.md §8.
- [ ] **Approved product list:** names, photos, descriptions, prices, variants and stock.
      Existing Squarespace products are reused as they are.
- [ ] **Payment approval:** which processor (Squarespace Payments or Stripe) and whether to
      connect PayPal Business. No live payments are switched on without this.
- [ ] **Shipping inputs:** see PAYMENTS-AND-SHIPPING.md §6. Ship-from location, rates,
      free-shipping threshold, local pickup, handling time.
- [ ] **Policies:** Shipping, Returns/Refunds, Privacy, Terms and Contact pages. Your text
      (or your counsel's). None will be invented. Note which already exist in the audit.
- [ ] **Booking link** for "Book a Consultation".
- [ ] **Brand imagery** for social sharing (1200×630) and, optionally, the intro.

## B. Functional testing (page enabled with a password, or site still Private)
- [ ] Layout on a real phone, plus the editor preview at 320, 375, 390, 430, 768, 1024 and 1440 widths:
      no sideways scrolling, nothing clipped, prices readable, buttons easy to tap
- [ ] "Explore the Collection" jumps to the products, and the first products show below the header
- [ ] Each category link filters correctly. Empty categories have been removed
- [ ] Product images are all square and consistent
- [ ] Single-option product: dropdown + Add to cart works from the grid
- [ ] Two-or-more-option product: "View options" opens the product page, and quantity works there
- [ ] Stock 0 shows "Sold out" and can't be added to the cart
- [ ] Cart: change quantities, remove items, subtotal correct
- [ ] Checkout as a guest (no account required): name, email, shipping address, shipping
      options (and pickup if offered), order summary
- [ ] Payment methods shown at checkout: cards and Apple Pay (iPhone/Safari), PayPal
      (desktop), Venmo (US phone, inside PayPal). Only the live ones are listed on the page
- [ ] Run one $0 test order with a single-use 100%-off code: confirmation email arrives,
      merchant notification arrives, inventory drops by 1. Then restock and delete the code
- [ ] Booking button opens the right booking page
- [ ] Footer links: Contact, Shipping, Returns, Privacy, Terms, main site all work
- [ ] Rest of the site unchanged: home page, existing shop and header/footer look as before

## C. Launch (only after your approval)
- [ ] Delete or hide placeholder products
- [ ] SEO description revised to match the final assortment
- [ ] Social image set
- [ ] "Hide page from search results" switched **off**. Leave it on if the page should be QR/direct-link only
- [ ] Page password removed and **Enable page** switched on
- [ ] Optional: add to the main navigation by dragging it from Not linked into Main Navigation
- [ ] Generate the QR code for `/wellness-collection` (Squarespace's built-in QR tool, or any free generator) and scan it to test
- [ ] Site-level: if the whole site is still Private, it has to be published for anyone to
      see this page. That's a separate decision for you

## D. Sign-in, patient portal and notifications (see ACCOUNTS-AND-NOTIFICATIONS.md)
- [ ] **Decision:** which patient portal (existing system, Squarespace Scheduling with a BAA, or a dedicated platform). Signed **BAA** on file
- [ ] Customer Accounts on. The native header "Account login" element is off, and a single "Sign in" goes to `/sign-in`
- [ ] `/sign-in` built from section-copy.md. Shop button opens `/account/login`, portal button opens the real portal login
- [ ] Portal feature list on `/sign-in` matches what the portal actually offers
- [ ] "Existing patient?" link added under Book a Consultation. Footer "Sign in" link added
- [ ] Each clinician has their own portal login with multi-factor authentication
- [ ] Test with a **test patient** profile: booking, intake submission and secure message all notify the right clinician, and **no clinical details appear in the email or text**
- [ ] Test shop order: owner, Admin and Store Manager recipients receive the new-order email
- [ ] Every Squarespace form carries the "don't include medical information" notice
- [ ] Shop account: create an account at a $0 test checkout, then log in at `/account/login` and see the order
