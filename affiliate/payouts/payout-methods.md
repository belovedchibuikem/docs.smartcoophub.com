# Payout methods

Withdrawals use the payment method you set during account verification on **Profile**.

---

## Payout methods

Set your method on **Profile** when you enter bank details. See [Profile](../account/profile.md).

| Method | Description |
|--------|-------------|
| Bank transfer | Default — funds sent to your bank account |
| PayPal | Payout via PayPal |
| Stripe | Payout via Stripe |

When you submit **Requesting a payout**, the system uses the method saved on your verified bank details.

Administrators process pending requests according to this method.

---

## Bank details used for payout

| Field | Purpose |
|-------|---------|
| Bank name | Receiving bank |
| Account number | Your account number |
| Account name | Name on the account |
| Verification number | Optional bank verification ID |
| Bank branch | Branch name |
| SWIFT code | International transfers |

Admin must verify your bank account before it counts toward full verification and referral link eligibility.

---

## Older withdraw methods

If your menu includes a separate older withdraw option, you choose from enabled methods listed there. Each method may define:

- Minimum and maximum amounts
- Fixed and percentage charges
- Currency conversion rate
- Extra form fields on the preview step

---

## Withdrawal statuses

| Status | Meaning |
|--------|---------|
| Pending | Awaiting admin processing |
| Processing | Payment in progress |
| Completed | Paid out |

Track status in [Payout history](./payout-history.md).

---

## Related pages

- [Profile](../account/profile.md)
- [Requesting a payout](./requesting-a-payout.md)
- [Payout history](./payout-history.md)
