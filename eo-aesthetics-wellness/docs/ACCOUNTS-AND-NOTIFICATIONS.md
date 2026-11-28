# Patient / client sign-in and clinician notifications

## 1. The design in one paragraph

Customers see **one "Sign in" entry** in the header, footer and consultation section. It
opens a simple `/sign-in` page with **two clearly labelled doors**:

- **Shop account:** native Squarespace customer accounts. Order history, tracking, saved
  addresses and faster checkout. Free and built in.
- **Patient portal:** a separate **HIPAA-capable** system for appointments, intake and
  consent forms, care instructions and secure messages with clinicians.

**Clinicians are notified by the system that holds the information.** The patient portal or
booking system notifies them about clinical events, and Squarespace notifies staff about
shop orders. Patient health information never passes through Squarespace.

Prototype: `prototype/sign-in.html`. Screenshots: `screenshots/sign-in-390px-mobile.png` and
`screenshots/sign-in-1440px-desktop.png`.

## 2. Why two systems instead of one Squarespace login

Squarespace says plainly that its forms, member areas and customer accounts are **not** for
protected health information (PHI). Its only HIPAA-capable feature is **Squarespace
Scheduling (Acuity)**, and only on the Premium or Powerhouse plan, with a signed Business
Associate Agreement (BAA). That BAA covers nothing else on the site.
([Acuity Scheduling and HIPAA](https://support.squarespace.com/hc/en-us/articles/360028867231-Acuity-Scheduling-and-HIPAA),
[Form blocks](https://support.squarespace.com/hc/en-us/articles/206566737-Form-blocks))

For an aesthetics and wellness practice, things like intake answers, treatment history,
photos, messages and even "who booked which treatment" can be PHI. So:

| Information | Lives in | Never in |
|---|---|---|
| Product orders, shipping addresses, receipts | Squarespace (shop account) | — |
| Appointments, intake, consents, photos, notes, messages, care plans | Patient portal / booking system with a BAA | Squarespace pages, forms, member areas, contact form, order notes |

Payment note: PayPal and Stripe are not HIPAA-covered services. Keep clinical details out of
product names, order notes and payment descriptions.

## 3. Door 1 — Shop account (Squarespace, free)

Setup, about 10 minutes:
1. Prerequisites: SSL set to **Secure**, and checkout on your domain. Both are normal for 7.1.
2. **Selling → Customer Accounts → On**
   ([Customer accounts](https://support.squarespace.com/hc/en-us/articles/115012777327-Customer-accounts)).
3. Squarespace then adds its own **Login / Account** link to the header automatically. You
   can't change its wording. **Recommended:** go to Edit site header → Add elements, turn
   **Account login off**, and use **one** "Sign in" entry that points to `/sign-in`
   instead (§5). That keeps a single front door for both patients and shoppers.
4. The `/sign-in` page's **Sign in to shop account** button links to `/account/login`.
   That's Squarespace's documented login link, which opens the native sign-in window.
5. Leave guest checkout as it is. Squarespace never makes accounts mandatory, and that's the
   right choice for conversion.

What customers get: order history, order status, saved addresses and faster checkout.
They can create an account at checkout, or from the order confirmation.
Caveat: orders placed while logged out don't appear in that customer's account history.

## 4. Door 2 — Patient portal (HIPAA-capable, decision needed)

**First choice: use the portal in the booking or EMR system you already have,** if it offers a
patient portal and signs a BAA. Most aesthetics and medical-spa platforms do. That adds
$0 and keeps clinicians in the tool they already use.

If you don't have one, evaluate in this order:

| Option | Pros | Watch-outs |
|---|---|---|
| **A. Your existing booking/EMR portal** (if it signs a BAA) | No new vendor; clinicians already use it | Confirm the BAA, the portal features and the notification settings |
| **B. Squarespace Scheduling (Acuity), Premium or Powerhouse, with BAA** | Same vendor as the site; online booking, HIPAA-mode intake forms and client self-rescheduling | **Paid plan upgrade (needs your approval).** It's scheduling plus forms, not a full chart or secure messaging. HIPAA mode switches off some integrations; follow Acuity's HIPAA setup guide ([Acuity help](https://help.acuityscheduling.com/hc/en-us/articles/16689567523597)) |
| **C. A dedicated practice platform with a portal** (EMR or practice-management tools built for aesthetics or wellness clinics) | Full chart, consents, photos, secure messaging, e-prescribing where licensed | New subscription; migration effort |

**Non-negotiables for whichever system you choose:**
- A signed BAA, kept on file.
- Each clinician has their own login, with multi-factor authentication turned on.
- Patients log in to the portal's own secure site. Squarespace only links to it.
- Notifications contain **no clinical details** (§6).

**Patient experience, from end to end:**
1. **Discover.** The Wellness Collection shows "Book a Consultation" and "Existing patient?
   Sign in to the Patient Portal".
2. **Book.** Booking happens in the portal or booking system. The patient creates their
   portal login there, or gets an invite email.
3. **Before the visit.** The portal sends intake and consent forms. The patient completes them on their phone.
4. **Clinician alerted:** "New intake submitted. Log in to review."
5. **Visit and evaluation.** If a therapy needs a prescription or licensed dispensing, it's
   handled inside the clinical workflow, **never** through the online shop.
6. **After the visit.** Care instructions and follow-up messages go through the portal, and
   the patient rebooks from the portal.
7. **Eligible retail products** a clinician recommends: the clinician can send a plain link to
   the product in the Wellness Collection. The patient buys it as a normal shop customer.

## 5. Where "Sign in" appears (all native, no code)

| Location | How |
|---|---|
| Header | Phones: a person icon. Desktop: a "Sign in" text link. In Squarespace this is either the header's **Button** element labelled `Sign in` → `/sign-in`, or a `Sign in` link in the main navigation. Choose based on what your header already uses (audit). |
| Footer | Add a `Sign in` link → `/sign-in`. |
| Wellness Collection, consultation section | Text link `Existing patient? Sign in to the Patient Portal →` → `/sign-in#portal`, or straight to the portal URL. |
| `/sign-in` page | A regular page in Main Navigation, or in Not linked if you only want it reached from the header button. Built from native Text, Button and Divider blocks. Copy is in `squarespace/section-copy.md`. |

## 6. Clinician and staff notifications

**Rule:** notifications say *that* something happened and *where* to look, never *what* it
says. "New secure message from a patient: log in to view" is fine. Symptoms, treatment
names, photos or form answers in an email or text message are not.

| Event | Sent by | Who's notified | Channel | Content |
|---|---|---|---|---|
| Consultation booked, rescheduled or canceled | Booking/portal system | Assigned clinician + front desk | Email or app push (SMS only if the system allows it in HIPAA mode) | Time, and patient first name or initials, per your policy. **No treatment details** |
| Intake or consent form submitted | Portal | Assigned clinician | Email or app push | "New form submitted. Log in to review." |
| Secure message from a patient | Portal | Assigned clinician / care team inbox | Email or app push | "New message. Log in to view." |
| Daily schedule | Booking system | Each clinician | Morning email digest | Times only, or the minimum your policy allows |
| New shop order | Squarespace | Owner, Admins, **Store Managers** | Email + Squarespace app | Normal order details (no clinical notes) |
| Low stock | Squarespace | Admins + Store Managers | Email | Product and quantity |
| Website contact form | Squarespace | Front-desk email | Email | Contact request only. The form says *"Please don't include medical information."* |

**Squarespace setup for order notifications.** New-order emails go to the owner and to every
contributor with **Admin** or **Store Manager** permissions
([Contributor permissions](https://support.squarespace.com/hc/en-us/articles/206537297-Contributor-roles-and-permissions)):
- Invite fulfillment staff as **Store Manager**. They can manage products and orders but
  can't change tax, shipping or discounts.
- Clinicians **don't** need Squarespace access unless they fulfill shop orders. Least access is safest.
- To route order emails to a shared inbox, such as an orders@ mailbox, invite that address as
  a Store Manager.

**Clinical notification setup** is done in the chosen portal. For each clinician:
1. Create their own staff account. Never share logins.
2. Assign their calendar and services.
3. Turn on notifications for bookings, cancellations, intake submissions and messages.
4. Check that the email or text templates contain no clinical details.
5. Send a test booking and a test message using a **test patient** profile, not a real patient.

## 7. Costs

| Item | Cost |
|---|---|
| Squarespace customer accounts | Included; $0 extra |
| `/sign-in` page and links | $0 (native pages and blocks) |
| Patient portal | **$0 if your existing system includes it.** Otherwise a plan upgrade or new subscription, **which needs your approval.** Prices weren't verified this session; check the vendor's current pricing |
| Clinician notifications | Included in the portal or booking system |

## 8. What I need from you

1. **Your current booking system** (and EMR, if separate), and whether it has a patient
   portal and signs a BAA.
2. **Clinicians and staff:** who should receive which notifications (names and roles only,
   no patient data).
3. **Your HIPAA privacy contact.** The person who keeps BAAs on file and approves notification wording.
4. **Header choice:** is the header's Button element free for "Sign in", or should "Sign in"
   go in the navigation?

## 9. Rollback

Turn Customer Accounts off (existing accounts are kept, just hidden). Disable or delete
`/sign-in`, and remove the Sign in links. The portal is separate, so nothing on the site
depends on it.
