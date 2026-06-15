# Integrations

Connect payment gateways, withdrawal methods, external banks, and wire transfer settings so members can deposit, withdraw, and transfer funds.

## Before you start

- Payment gateway module enabled in **System Config**.
- Staff settings permissions.

## Payment gateways

### Automatic gateways

1. Open **Payment Gateways** → **Automatic**.
2. Edit each gateway, enter API credentials, and enable or disable as needed.

<figure class="docs-screenshot">
  <img src="/screenshots/cooperative-gateway-automatic.png" alt="Automatic payment gateway configuration list" />
  <figcaption>Third-party payment gateways (Paystack, Flutterwave, and others).</figcaption>
</figure>

### Manual deposit methods

1. Open **Payment Gateways** → **Manual**.
2. Create methods with custom fields (bank name, account number, proof upload, and others).

<figure class="docs-screenshot">
  <img src="/screenshots/cooperative-gateway-manual.png" alt="Manual deposit method configuration" />
  <figcaption>Manual deposit methods with custom proof fields.</figcaption>
</figure>

## Withdrawal methods

1. Open **Withdrawals** → **Withdrawal Methods**.
2. **Create** a method with minimum, maximum, and charge settings.
3. Enable or disable methods per cooperative.

<figure class="docs-screenshot">
  <img src="/screenshots/cooperative-withdraw-methods.png" alt="Withdrawal methods with limits and charges" />
  <figcaption>Member withdrawal channels and fee rules.</figcaption>
</figure>

## Other banks

Register banks for other-bank member transfers from the **Other Banks** settings screen when that module is enabled.

> If this page shows a server error, contact [support@smartcoophub.com](mailto:support@smartcoophub.com) — the feature may require module activation.

## Wire transfer

1. Open **Wire Transfer Setting** to configure wire transfer options.
2. Open **Wire Transfer Form** to set the beneficiary fields members must complete.

<figure class="docs-screenshot">
  <img src="/screenshots/cooperative-wire-transfer.png" alt="Wire transfer settings" />
  <figcaption>Wire transfer configuration for international transfers.</figcaption>
</figure>

## Approve deposits and withdrawals

After gateways and methods are configured, staff approve member requests from:

- **Deposits** — pending deposit queue
- **Withdrawals** — pending withdrawal queue

Full procedures: [Deposits and withdrawals](../financial-management/deposits-and-withdrawals.md).

<figure class="docs-screenshot">
  <img src="/screenshots/cooperative-deposits-pending.png" alt="Pending deposits approval queue" />
  <figcaption>Pending deposit approvals.</figcaption>
</figure>

<figure class="docs-screenshot">
  <img src="/screenshots/cooperative-withdraw-pending.png" alt="Pending withdrawals approval queue" />
  <figcaption>Pending withdrawal approvals.</figcaption>
</figure>

Success messages:

- Approve deposit: **Deposit request approved successfully**
- Reject deposit: **Deposit request rejected successfully** (requires a message)
- Approve withdrawal: **Withdrawal approved successfully**

## Deposit reversals

Open **Deposit Reversals** to reverse an approved deposit that was posted in error.

## Related pages

- [Deposits and withdrawals](../financial-management/deposits-and-withdrawals.md)
- [Transfers](../financial-management/transfers.md)
- [Cooperative profile](./cooperative-profile.md)
