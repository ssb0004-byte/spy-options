# Payments, fees and shipping

Status: **not yet verified on your account.** The site is Private and I have not had
logged-in access. The facts below come from Squarespace's current help center (checked
2026-11-25). Your account-specific status gets filled in during the audit.

## 1. Recommended configuration (simplest compliant setup)

**Squarespace Payments, or Stripe if Squarespace Payments isn't available to you, plus PayPal.**
All three of your preferred methods then run through native checkout, with no extra software.

| Method | How it's enabled on Squarespace | Conditions (verified in docs) |
|---|---|---|
| **Cards** | Squarespace Payments *or* Stripe | Connecting Squarespace Payments **replaces** Stripe. You can't run both. |
| **Apple Pay** | Automatic with Squarespace Payments or Stripe | On by default and no extra fee. Shows only on Apple devices and browsers that support it, and only for order totals above $0. Not available for subscriptions. ([Apple Pay](https://support.squarespace.com/hc/en-us/articles/227171968-Accept-Apple-Pay-at-checkout)) |
| **PayPal** | Commerce → Payments → connect PayPal | Needs a **PayPal Business** account. Shoppers on desktop see "Continue with PayPal". One-time payments only. ([PayPal](https://support.squarespace.com/hc/en-us/articles/206545517-Accepting-PayPal)) |
| **Venmo** | Comes through the PayPal connection | **Mobile only.** The shopper must have mobile web purchases turned on in the Venmo app and use a supported mobile browser. They choose Venmo after tapping "Continue with PayPal". Venmo is **not** offered on desktop. |

So the payment line may say "Venmo", but only once PayPal is connected, and the
Venmo option should be confirmed on a real US iPhone or Android phone during testing.

## 2. Fees (US, from Squarespace's current tables)

[Transaction fees and processing rates](https://support.squarespace.com/hc/en-us/articles/27853679334157-Transaction-fees-and-payment-processing-rates)
and [pricing](https://www.squarespace.com/pricing):

| Plan | Squarespace commerce fee (physical goods) | Card processing via Squarespace Payments (domestic) |
|---|---|---|
| Basic | 2% | 2.9% + $0.30 |
| Core | 0% | 2.9% + $0.30 |
| Plus | 0% | 2.7% + $0.30 |
| Advanced | 0% | 2.5% + $0.30 |
| Legacy Business / Personal | 3% | per legacy terms |
| Legacy Commerce Basic / Advanced | 0% | per legacy terms |

- **Apple Pay:** no additional fee on top of normal card processing.
- **PayPal and Venmo:** PayPal charges its own merchant rates, which vary by account. Check
  them in your PayPal Business account. Squarespace's commerce fee (if any on your plan) also applies.
- **Stripe:** Stripe's own rates apply if you use Stripe instead of Squarespace Payments.
- **Automated tax** (if used): 0.15% on Core, 0.10% on Plus, 0.05% on Advanced. Not available on Basic.

**Recurring cost added by this project: $0.** No apps, plugins or new subscriptions. The
only plan-dependent item is code injection for the optional CSS (Core and above). On Basic,
use the Custom CSS fallback, which costs nothing extra.

## 3. Product eligibility drives what's possible

Integrated checkout is only for products your processors allow. See IMPLEMENTATION.md §8.
If Precision Peptide Pens contain a drug substance, none of these processors should be used
to sell them online to consumers, and an external invoice is **not** a workaround. The
external processor's acceptable-use rules and the law apply just the same.

## 4. Fallback: external invoicing (only for eligible items integrated checkout can't handle)

Example: a custom bundle quoted after a consultation. Use **Squarespace Invoicing** if it's
on your plan, or **PayPal Invoicing** from your PayPal Business account. With PayPal
Invoicing, the customer can pay through PayPal, and Venmo where PayPal offers it. Record each
invoice in a simple order log (customer, items, total, paid/unpaid, date shipped), and adjust
Squarespace inventory by hand so stock stays accurate. Use this only when it's genuinely needed.
It adds admin work that native checkout avoids.

## 5. Do-not-do list

- Don't turn on live payments, or switch processors, without your explicit approval.
- Don't show a payment method or logo that isn't live.
- Don't describe restricted products in vague terms to get past processor review.

## 6. Shipping and fulfillment — what Squarespace supports natively

| Need | Native support | Where |
|---|---|---|
| Flat-rate shipping | Yes | Commerce → Shipping → Add option → Flat rate |
| Weight- or carrier-calculated rates | Yes (carrier-calculated depends on plan) | Commerce → Shipping |
| Free shipping over a threshold | Yes, as a **Free shipping discount** with a minimum order amount | Marketing → Discounts |
| Local pickup | Yes, as a pickup shipping option with your instructions | Commerce → Shipping |
| Inventory tracking | Yes, stock decreases automatically on each order | Commerce → Inventory |
| Fulfillment and tracking emails | Yes. Mark an order fulfilled, add the carrier and tracking number, and the customer is emailed | Commerce → Orders |
| Guest checkout | Yes, the default. Customer accounts are optional | Commerce → Customer accounts (leave optional) |

**What I need from you to finish shipping** (no rates or delivery times will be invented):
1. Where you ship from (ZIP code), and whether you ship US-only.
2. Your shipping approach: flat rate (and the amount), or by weight, or carrier-calculated.
3. Whether you offer free shipping over a threshold, and what that threshold is.
4. Whether you offer local pickup, and the pickup address, hours and instructions.
5. Typical handling time, which goes into your shipping policy.
