# Deposits and Withdrawals

Staff review member **deposit** requests (wallet funding and related payments) and **withdrawal** requests before funds move. Payment gateways and withdrawal methods are configured under [Integrations](../settings/integrations.md).

## Before you start

- Deposit and/or withdrawal modules enabled in **System Config**.
- Staff permission for **Deposits** and **Withdrawals** menu items.

---

## Deposits

Open **Deposits** from the sidebar. Use status filters or widgets to view:

| View | Use when |
|------|----------|
| Pending | Requests awaiting approval |
| Approved | Staff-approved requests |
| Rejected | Declined requests |
| Successful | Completed deposits |
| Initiated | In-progress requests |
| All | Full deposit log |

### Approve a pending deposit

1. Open **Deposits** and go to pending requests (use the **Pending Deposit** widget or filter).
2. Open **Details** for the request.
3. Verify amount, method, and member reference. Manual deposits may include proof attachments.
4. Click **Approve**.

### Result

**Deposit request approved successfully**

### Reject a deposit

Submit **Reject** with a required message.

### Result

**Deposit request rejected successfully**

<figure class="docs-screenshot">
  <img src="/screenshots/cooperative-deposits-pending.png" alt="Pending deposit requests awaiting staff approval" />
  <figcaption>Pending deposits queue.</figcaption>
</figure>

<figure class="docs-screenshot">
  <img src="/screenshots/cooperative-deposits-approved.png" alt="Approved deposits history" />
  <figcaption>Approved deposits after staff action.</figcaption>
</figure>

### Deposit reversals

If an approved deposit was posted in error, open **Deposit Reversals** to reverse the transaction.

---

## Withdrawals

Open **Withdrawals** in the sidebar:

| View | Menu item |
|------|-----------|
| All requests | **All Withdrawals** |
| Pending | Filter from the withdrawal log |
| Approved / Rejected | Use status filters on the log |
| Payout channels | **Withdrawal Methods** |

### Approve or reject a withdrawal

1. Open pending withdrawal **Details**.
2. Verify member balance, method, and charges.
3. Click **Approve** — result: **Withdrawal approved successfully**
4. Or click **Reject** and provide a reason when required.

<figure class="docs-screenshot">
  <img src="/screenshots/cooperative-withdraw-pending.png" alt="Pending withdrawal requests" />
  <figcaption>Pending withdrawals awaiting approval.</figcaption>
</figure>

### Withdrawal methods

Configure allowed payout channels under **Withdrawals** → **Withdrawal Methods**. See also [Integrations](../settings/integrations.md).

<figure class="docs-screenshot">
  <img src="/screenshots/cooperative-withdraw-methods.png" alt="Withdrawal method configuration with min max limits" />
  <figcaption>Withdrawal methods with limits and charges.</figcaption>
</figure>

---

## Staff-initiated balance changes

From a member detail page, **Balance** adds or subtracts wallet funds directly — separate from the deposit and withdrawal approval queues. See [Viewing members](../member-management/viewing-members.md#adjust-balance).

## Related pages

- [Integrations](../settings/integrations.md)
- [Viewing members](../member-management/viewing-members.md)
- [Transfers](./transfers.md)
