# Backend–Mobile Gap Analysis & Parity Document

**Date:** March 2025  
**Purpose:** Logically verify contribution plans, payment methods, loan processes, rotational onboarding (position selection), and web–mobile parity.

---

## Table of Contents

1. [Contribution Plans](#1-contribution-plans)
2. [Payment Methods](#2-payment-methods)
3. [Loan Processes](#3-loan-processes)
4. [Rotational Contribution – Position Selection at Onboarding](#4-rotational-contribution--position-selection-at-onboarding)
5. [Web vs Mobile Parity Checklist](#5-web-vs-mobile-parity-checklist)

---

## 1. Contribution Plans

### 1.1 Backend Contribution Types

| ID | Type | Module Key | Backend API |
|----|------|------------|-------------|
| 1 | General | `general_contribution` | `GET /contribution/view/general` |
| 2 | Target | `target_contribution` | `GET /contribution/view/target` |
| 3 | Rotational | `rotational_contribution` | `GET /contribution/view/rotational` |
| 4 | Investment | `investment_contribution` | `GET /contribution/view/investment` |
| 5 | Esusu | `esusu_contribution` | `GET /contribution/view/esusu` |
| 6 | Shares | `shares_contribution` | (General/shares hybrid) |

### 1.2 Backend Apply Flow (All Types)

| Step | Endpoint | Purpose |
|------|----------|---------|
| 1 | `POST /contribution/apply/{plan_id}` | Apply with `amount`, `target_amount` (target), `position_number` (rotational: e.g. `1` or `1,3,5`) |
| 2 | `GET /contribution/application-preview/{plan_id}/{target_amount}/{position_number}/{amount}` | Preview before confirm |
| 3 | `POST /contribution/apply-confirm/{contribution_id}/{target_amount}/{position_number}/{amount}` | Confirm and create contribution |
| 4 | Payment | `GET /contribution/deposit/methods/{plan_id}/{contribution_number}` → `POST /contribution/deposit/insert` |

### 1.3 Mobile Contribution Gaps

| Contribution Type | Mobile Status | Gap |
|--------------------|---------------|-----|
| **General** | Design screens (apply, dashboard); static data | No `GET /view/general`; no apply API wiring |
| **Target** | Create Target screen; static | No `GET /view/target`; no apply/confirm API |
| **Rotational** | List + detail; filters; mock data | No **apply/join with position selection**; Apply button goes to `rotational-list` (existing) instead of new join flow |
| **Investment** | Investment Plans (links only) | No list/detail/apply screens; no `GET /view/investment` |
| **Esusu** | List, detail, group; API refs | No apply/join; Apply goes to `esusu-list`; no browse plans |
| **Shares** | Apply + dashboard screens | Static; no API integration |

### 1.4 Technicalities – Backend vs Mobile

| Technicality | Backend | Mobile |
|--------------|---------|--------|
| Plan list | `GET /contribution/plans` (cooperative-specific) | Hardcoded cards in `contribution_plans_screen_content.dart` |
| Apply params | `amount`, `target_amount`, `position_number` per type | Not sent; UI-only navigation |
| Position validation | Against `total_participant`, taken positions | N/A – no apply screen |
| Pool creation | Auto when first rotational join | N/A |
| Installment logs | `GET /contribution/rotational/instalment/logs/{contribution_number}/{pool_id}` | Referenced but no HTTP client |

---

## 2. Payment Methods

### 2.1 Backend Payment Methods

| Context | Endpoint | Purpose |
|---------|----------|---------|
| Deposit (wallet) | `GET /deposit/methods` | Cooperative gateways (Paystack, Flutterwave, etc.) |
| Contribution pay | `GET /contribution/deposit/methods/{plan_id}/{contribution_number}` | Methods for contribution payment |
| Loan repay | `GET /loan/deposit/methods/{plan_id}` | Methods for loan repayment (route: `{id}` only) |
| Withdrawal | `GET /withdraw-method` | Cooperative withdrawal methods (e.g. bank wire) |

**Models:** `Gateway`, `GatewayCurrency` (cooperative-scoped), `WithdrawMethod`, `Form` (dynamic fields for bank details).

### 2.2 Mobile Payment Gaps

| Aspect | Backend | Mobile |
|--------|---------|--------|
| Method source | API (`/deposit/methods`, etc.) | **Static list** (Mastercard, Paystack, Flutterwave, Bank Transfer) in `payment_method_screen_content.dart` |
| Cooperative-specific | Yes – per cooperative | No – hardcoded |
| Payment execution | `POST /contribution/deposit/insert`, `POST /loan/deposit/insert` | Not wired; success screen is prototype only |
| Withdrawal | `POST /apply`, `GET /withdraw/store`, `POST /withdraw-request/confirm` | Withdrawal Bank screen exists; no API wiring |

### 2.3 Required Mobile Updates

1. **Fetch payment methods from API** – Replace static list with `GET /contribution/deposit/methods/{plan_id}/{contribution_number}` (or equivalent for context).
2. **Gateway display** – Use `Gateway`/`GatewayCurrency` fields (name, logo, min/max) for UI.
3. **Payment flow** – Wire Pay button → `POST /contribution/deposit/insert` (or loan/withdrawal equivalents) with selected method and amount.
4. **Manual methods** – Handle methods with `code >= 1000` (upload proof, confirmation).

---

## 3. Loan Processes

### 3.1 Backend Loan Flow

| Step | Endpoint | Purpose |
|------|----------|---------|
| List plans | `GET /loan/plans` | Active loan plans |
| Apply | `POST /loan/apply/{plan_id}` | Submit amount; eligibility check (max = % of savings) |
| Preview | (Web only – session) | `loanPreview()` not in API routes |
| Confirm | `POST /loan/confirm/{plan_id}` | Create Loan (status PENDING) |
| Staff | Approve/Reject | (Staff panel) |
| Repay | `GET /loan/deposit/methods/{id}` | Payment methods |
| Repay | `POST /loan/deposit/insert` | Process repayment (installment_date[], amount) |
| Installments | `GET /loan/instalment/logs/{loan_number}` | Schedule and history |

### 3.2 Mobile Loan Gaps

| Gap | Details |
|-----|---------|
| No API integration | Plans, apply, confirm, repay use mock data |
| No `loanPreview` API | Web uses session; mobile needs stateless preview or inline in confirm |
| Loan installment schedule | `GET /loan/instalment/logs/{loan_number}` exists; **no dedicated screen** in mobile |
| Repayment flow | Pay Now → Payment Method → Pay is UI-only; no `loan/deposit/*` calls |
| Route mismatch | `loan/deposit/methods/{id}` has one param; controller may expect `$loan_number` too |
| Eligibility | Max loan = % of savings; mobile does not show or validate |

### 3.3 Technicalities – Loan

| Item | Backend | Mobile |
|------|---------|--------|
| Interest modes | Simple, Upfront, Reducing balance | Not reflected in UI |
| Guarantors | Optional; by email | Form exists; not wired |
| Installment schedule | Per `installment_interval` days | No schedule screen |
| Auto-pay | Cron from balance | N/A in mobile |

---

## 4. Rotational Contribution – Position Selection at Onboarding

### 4.1 Clarification

**User onboarding** (7-step profile completion) does **not** include contribution or position selection.  
**Rotational onboarding** = joining a rotational contribution plan. Position selection happens **at that moment**, not at user sign-up.

### 4.2 Backend Position Selection (Rotational Join)

- **Web:** `plans.blade.php` – Rotational plans show `contributionBtn`; modal for position grid.
- **API:**  
  - `POST /contribution/apply/{id}` accepts `position_number` (e.g. `1` or `1,3,5`).
  - `GET /contribution/application-preview/{plan_id}/{target_amount}/{position_number}/{amount}` – preview with position.
  - `POST /contribution/apply-confirm/...` – confirms with position(s).

### 4.3 Mobile Gap – Rotational Apply with Position

| Current | Expected |
|---------|----------|
| Rotational card “Apply” → `rotational-list` (existing contributions) | Rotational card “Apply” → Browse rotational plans → Select plan → **Choose position(s)** → Preview → Confirm → Payment |
| No position selection | **Position grid** (1 to N) where user taps available position(s) |
| No `apply`, `application-preview`, `apply-confirm` usage | Wire full apply flow with `position_number` |

### 4.4 Required Mobile Implementation

1. **Rotational plan browse** – From Contribution Plans, “Apply” for Rotational → list plans from `GET /contribution/plans` (filter `contribution_type_id == 3`).
2. **Position selection screen** – After selecting plan and amount:
   - Fetch available positions (backend may need `GET /contribution/rotational/available-positions/{plan_id}` or derive from plan `total_participant` and existing `PoolParticipant`s).
   - UI: Grid of positions 1..N; taken positions disabled; user selects one or more.
   - `position_number` = single (`"3"`) or multiple (`"1,3,5"`).
3. **Preview** – Call `GET /contribution/application-preview/{plan_id}/{target_amount}/{position_number}/{amount}` (target_amount = 0 for rotational).
4. **Confirm** – Call `POST /contribution/apply-confirm/...` with `contribution_id` from apply response.
5. **Payment** – Proceed to payment method and `POST /contribution/deposit/insert`.

### 4.5 Backend Check

- `Api\ContributionController::applyContribution` returns `redirect_url` with `application-preview` route.
- `confirm()` expects `contribution_id` – ensure apply step returns a `contribution_id` before confirm (or adjust flow if backend creates contribution on apply vs confirm).

---

## 5. Web vs Mobile Parity Checklist

### 5.1 Contribution Plans

| Feature | Web | Mobile | Action |
|---------|-----|--------|--------|
| List plans from API | ✅ | ❌ | Fetch `GET /contribution/plans` |
| General apply | ✅ | ❌ | Wire apply + confirm + payment |
| Target apply (target_amount) | ✅ | ❌ | Wire apply + confirm + payment |
| Rotational apply + position | ✅ | ❌ | Add position selection screen; wire apply flow |
| Investment apply | ✅ | ❌ | Add list/detail/apply |
| Esusu browse/join | ✅ | ❌ | Add plan browse + join |
| Shares apply | ✅ | ❌ | Wire API |
| Installment logs | ✅ | ✅ (Rotational, Esusu) | Ensure API wired |
| Auto-pay toggles | ✅ | Partial | Wire rotational/esusu/target auto-pay APIs |

### 5.2 Payment

| Feature | Web | Mobile | Action |
|---------|-----|--------|--------|
| Methods from API | ✅ | ❌ | Fetch deposit/contribution/loan methods per context |
| Pay via gateway | ✅ | ❌ | Wire `POST .../deposit/insert` |
| Manual deposit proof | ✅ | ❌ | Handle manual methods |
| Withdrawal flow | ✅ | Partial | Wire withdraw apply/store/confirm |

### 5.3 Loans

| Feature | Web | Mobile | Action |
|---------|-----|--------|--------|
| Plans from API | ✅ | ❌ | `GET /loan/plans` |
| Apply + confirm | ✅ | ❌ | Wire `POST /loan/apply`, `POST /loan/confirm` |
| Installment schedule | ✅ | ❌ | Add screen for `GET /loan/instalment/logs` |
| Repayment | ✅ | ❌ | Wire `loan/deposit/methods` + `loan/deposit/insert` |
| Loan preview/eligibility | ✅ | ❌ | Show max amount, total repayment |

### 5.4 Cooperatives, Profile, KYC

| Feature | Web | Mobile | Status |
|---------|-----|--------|--------|
| Cooperative switcher | ✅ | UI exists | Wire API |
| My/Browse/Join | ✅ | UI exists | Wire API |
| Profile completion | ✅ | Widget exists | Wire onboarding progress API |
| KYC banner | ✅ | Widget exists | Wire kv status |
| Next of Kin | ✅ | Screen + API | Implemented |

### 5.5 Other

| Feature | Web | Mobile | Action |
|---------|-----|--------|--------|
| Dashboard modules | ✅ | Static | Use `modules` from API to show/hide sections |
| Latest credits/debits | ✅ | Recent Transaction | Align structure |
| Referral link | ✅ | ❌ | Add if module enabled |

---

## Summary of Priority Actions

### P0 – Critical for Parity

1. **Rotational apply with position selection** – New flow: browse plans → select plan → choose position(s) → preview → confirm → payment.
2. **Payment methods from API** – Replace static list; fetch per context (contribution, loan, etc.).
3. **Payment execution** – Wire `POST .../deposit/insert` for contributions and loans.

### P1 – High

4. **Contribution apply flow** – Wire apply, application-preview, apply-confirm for General, Target, Esusu, Investment.
5. **Loan apply + repay** – Wire loan APIs; add installment schedule screen.
6. **API data layer** – Introduce `ApiClient`, repositories, models for all contribution/loan/payment flows.

### P2 – Polish

7. **Dashboard modules** – Use `modules` to show/hide sections.
8. **Withdrawal flow** – Complete wiring for withdraw apply/store/confirm.

---

## Backend API Quick Reference (Relevant Endpoints)

```
# Contribution
GET  /contribution/plans
POST /contribution/apply/{id}              # body: amount, target_amount?, position_number?
GET  /contribution/application-preview/{plan_id}/{target_amount}/{position_number}/{amount}
POST /contribution/apply-confirm/{contribution_id}/{target_amount}/{position_number}/{amount}
GET  /contribution/view/{general|target|rotational|investment|esusu}
GET  /contribution/deposit/methods/{plan_id}/{contribution_number}
POST /contribution/deposit/insert/{plan_id}/{contribution_number}
GET  /contribution/rotational/instalment/logs/{contribution_number}/{pool_id}

# Loan
GET  /loan/plans
POST /loan/apply/{id}
POST /loan/confirm/{id}
GET  /loan/instalment/logs/{loan_number}
GET  /loan/deposit/methods/{id}
POST /loan/deposit/insert

# Payment
GET  /deposit/methods
GET  /contribution/deposit/methods/{plan_id}/{contribution_number}
GET  /loan/deposit/methods/{id}

# Withdrawal
GET  /withdraw-method
POST /apply
GET  /withdraw/store/{id}/{contribution_id}/{fdr_id}
GET  /withdraw/preview/{trx}/...
POST /withdraw-request/confirm/{trx}/...
```

---

*Document generated from backend exploration and mobile codebase analysis.*
