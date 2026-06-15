# Profile

Update your contact details, bank payout information, next of kin, identity documents, and affiliate plan.

---

## Profile settings

<span class="docs-step-badge">1</span> Open **Profile** from the sidebar.

<span class="docs-step-badge">2</span> Update your name, email, mobile, address, and profile photo.

<span class="docs-step-badge">3</span> Save your changes.

<figure class="docs-screenshot">
  <img src="/screenshots/affiliate-profile-setting.png" alt="Affiliate profile settings form" />
  <figcaption>Profile — contact details and avatar.</figcaption>
</figure>

Success message: **Profile updated successfully**

To change your password, see [Security](./security.md).

---

## Account verification

On **Profile**, complete all four verification steps before your referral links work.

<figure class="docs-screenshot">
  <img src="/screenshots/affiliate-verification.png" alt="Affiliate account verification hub with bank, NOK, document, and plan steps" />
  <figcaption>Account verification — required before referral links are active.</figcaption>
</figure>

### Bank details

| Field | Required | Notes |
|-------|----------|-------|
| Bank name | Yes | Name of your bank |
| Account number | Yes | Your account number |
| Account name | Yes | Name on the account |
| Verification number | No | Bank verification number, if applicable |
| Bank branch | No | Branch name |
| SWIFT code | No | For international transfers |
| Payment method | Yes | Bank transfer, PayPal, or Stripe |

Success message: **Bank details updated successfully. Verification status reset to pending.**

Admin must verify your bank details before this step counts toward full verification. See [Payout methods](../payouts/payout-methods.md) for how your payment method is used.

### Next of kin

| Field | Required | Notes |
|-------|----------|-------|
| Full name | Yes | Contact person's full name |
| Relationship | Yes | Spouse, parent, sibling, child, friend, or other |
| Phone | Yes | Contact phone number |
| Email | No | Contact email |
| Address | No | Contact address |

Success message: **Next of kin information updated successfully.**

### Identity document

Upload a valid ID document. Accepted types typically include national ID, voter's card, driver's license, passport, proof of address, or business registration.

You may see:

- **This document is already verified. Please contact admin to update.**
- **Your documents for KYC verification is under review. Please wait for admin approval**

### Affiliate plan

Choose your commission plan once. You cannot change it yourself after selection.

If you need a different plan: **You cannot change your plan once it has been selected. Please contact admin...**

---

## Older identity verification (if shown)

Some accounts also have a separate identity form used for an older payout path. If you see an extra identity option in your menu:

- **Your KYC is under review** — wait for admin approval
- **You are already KYC verified** — no further action needed
- **KYC data submitted successfully** — submission received

Most partners complete verification on **Profile** as described above. For payouts, see [Requesting a payout](../payouts/requesting-a-payout.md).

---

## Related pages

- [Payout methods](../payouts/payout-methods.md)
- [Security](./security.md)
- [Getting started](../getting-started.md)
