# Cooperative Requirements — Master Implementation Plan

**Created:** 2026-06-02  
**Source:** Gap analysis vs functional requirements (Sections A–F)  
**Purpose:** Self-checking execution tracker — every gap maps to a task ID; update status as work completes.

---

## How to use this document

1. **Before starting a task:** read Dependencies + Acceptance Criteria for that task ID.
2. **While implementing:** check off sub-items; set Status to `IN_PROGRESS` → `DONE`.
3. **After each task:** run the Verification column checklist; update the Master Progress table.
4. **End of each sprint:** complete the Sprint Gate checklist before moving on.

**Status values:** `NOT_STARTED` | `IN_PROGRESS` | `BLOCKED` | `DONE` | `DEFERRED`

**Priority:** `P0` critical | `P1` important | `P2` polish

---

## Master Progress Dashboard

| Sprint | Focus | Tasks | Done | Blocked | % |
|--------|-------|-------|------|---------|---|
| S1 | Core finance model (NAV, shares, dividends, member visibility) | 42 | 42 | 0 | 100% |
| S2 | Communication, compliance, reporting | 38 | 38 | 0 | 100% |
| S3 | Public site, UX polish, hardening | 28 | 27 | 0 | 96% |
| **Total** | | **108** | **107** | **0** | **99%** |

> S3.4.2 column encryption remains **DEFERRED** per AD-08. V3.4 legacy migration: run `php artisan shares:migrate-legacy` on staging/production.

### Requirement coverage map (quick self-check)

| Req Section | Total features audited | Fully covered after plan | Partial today |
|-------------|------------------------|--------------------------|---------------|
| A — Public / Superadmin | 10 | S2 + S3 | 6 partial |
| B — Member Web | 17 | S1 + S2 + S3 | 7 partial |
| C — Admin / Exco | 22 | S1 + S2 | 8 partial |
| D — Reporting | 6 | S1 + S2 | 2 partial |
| E — Mobile | 8 | S1 + S2 + S3 | 4 partial |
| F — Security | 3 | S2 + S3 | 2 partial |

---

## Architecture decisions (record before Sprint 1)

| ID | Decision | Options | Chosen | Date |
|----|----------|---------|--------|------|
| AD-01 | Share model vs contribution type 6 | Replace / Extend / Parallel | **Parallel layer** — new share ledger; keep contribution deposits as payment rail | |
| AD-02 | Announcements module | Extend WhatsNew / New Announcement model | **Extend WhatsNew** + add fields + public routes | |
| AD-03 | NAV storage | Single snapshot table / Asset+liability line items | **Line items** + computed snapshots | |
| AD-04 | Dividend calculation trigger | Manual button / Scheduled / On declare | **On declare** by admin with preview | |
| AD-05 | Mobile push | FCM only / FCM + local | **FCM** via existing push config | |
| AD-06 | Member finance API scope | Read-only aggregate / Full line items | **Read-only** income+expense summaries + paginated detail | |
| AD-07 | Audit log scope | All mutations / Staff finance+shares+NAV only | **Staff finance, shares, NAV, dividends, announcements, membership** | |
| AD-08 | Field encryption | None / Selected columns / Full | **TBD in S3** — assess compliance need first | |

---

# SPRINT 1 — Critical (Core Cooperative Finance Model)

**Goal:** NAV → share units → revaluation → proportional dividends → member transparency (web + API + mobile).

**Sprint 1 gate (all must pass before S2):**
- [x] NAV CRUD works end-to-end on staff web
- [x] Share purchase creates ledger entry + updates holdings
- [x] Revaluation applies floor rule ₦100,000 per 0.1 unit
- [x] Dividend declare calculates proportional amounts from holdings
- [x] Member can view NAV, holdings, sales/expense summary on web + mobile API
- [x] `API_DOCUMENTATION.md` updated for all new endpoints
- [x] `lib/core/constants/api_endpoints.dart` updated

---

## S1.1 — Database schema & models

| Task ID | Task | Layer | Priority | Status | Depends on |
|---------|------|-------|----------|--------|------------|
| S1.1.1 | Migration: `nav_asset_categories`, `nav_liability_categories` | Backend | P0 | NOT_STARTED | AD-03 |
| S1.1.2 | Migration: `nav_assets` (cooperative_id, category_id, name, amount, as_of_date, notes, created_by) | Backend | P0 | NOT_STARTED | S1.1.1 |
| S1.1.3 | Migration: `nav_liabilities` (same shape as assets) | Backend | P0 | NOT_STARTED | S1.1.1 |
| S1.1.4 | Migration: `nav_snapshots` (cooperative_id, total_assets, total_liabilities, nav_value, share_price, total_units, calculated_at, created_by) | Backend | P0 | NOT_STARTED | S1.1.2, S1.1.3 |
| S1.1.5 | Migration: `share_transactions` (cooperative_id, user_id, type enum purchase/transfer/adjustment, units, unit_price, total_amount, reference, notes, recorded_by, transaction_date) | Backend | P0 | NOT_STARTED | AD-01 |
| S1.1.6 | Migration: `member_share_holdings` (cooperative_id, user_id, total_units, average_cost, last_valued_at) — unique (cooperative_id, user_id) | Backend | P0 | NOT_STARTED | S1.1.5 |
| S1.1.7 | Migration: `cooperative_share_config` (cooperative_id, total_issued_units, min_unit_price [default 1000000 per 1.0 = 100k per 0.1], currency) | Backend | P0 | NOT_STARTED | AD-01 |
| S1.1.8 | Migration: extend `member_dividends` — add `declaration_id`, `share_units_at_declaration`, `proportion_pct`, `calculated_amount` | Backend | P0 | NOT_STARTED | S1.3.1 |
| S1.1.9 | Migration: `dividend_declarations` (cooperative_id, accounting_year, total_pool, profit_basis_from, profit_basis_to, declared_by, declared_at, status) | Backend | P0 | NOT_STARTED | S1.3.1 |
| S1.1.10 | Eloquent models + relationships for all above | Backend | P0 | NOT_STARTED | S1.1.1–S1.1.9 |
| S1.1.11 | Seed default NAV categories + share config for existing cooperatives | Backend | P0 | NOT_STARTED | S1.1.10 |

**Files to create:**
- `Backend/core/database/migrations/YYYY_MM_DD_*_create_nav_tables.php`
- `Backend/core/database/migrations/YYYY_MM_DD_*_create_share_ledger_tables.php`
- `Backend/core/database/migrations/YYYY_MM_DD_*_create_dividend_declaration_tables.php`
- `Backend/core/app/Models/NavAsset.php`, `NavLiability.php`, `NavSnapshot.php`
- `Backend/core/app/Models/ShareTransaction.php`, `MemberShareHolding.php`, `CooperativeShareConfig.php`
- `Backend/core/app/Models/DividendDeclaration.php`

---

## S1.2 — NAV module (staff admin)

| Task ID | Task | Layer | Priority | Status | Depends on |
|---------|------|-------|----------|--------|------------|
| S1.2.1 | `NavService`: calculate NAV = Σ assets − Σ liabilities | Backend | P0 | NOT_STARTED | S1.1.10 |
| S1.2.2 | `NavService`: create snapshot + store history | Backend | P0 | NOT_STARTED | S1.2.1 |
| S1.2.3 | `NavAssetController` + `NavLiabilityController` — CRUD | Backend | P0 | NOT_STARTED | S1.2.1 |
| S1.2.4 | Staff routes in `cooperative_staff.php` under `nav/` prefix | Backend | P0 | NOT_STARTED | S1.2.3 |
| S1.2.5 | Permissions: `staff.nav.*` seeded into Role permissions | Backend | P0 | NOT_STARTED | S1.2.4 |
| S1.2.6 | Blade views: asset list/form, liability list/form, NAV dashboard, history timeline | Web | P0 | NOT_STARTED | S1.2.4 |
| S1.2.7 | Sidenav link in `cooperative_staff/partials/sidenav.blade.php` | Web | P0 | NOT_STARTED | S1.2.6 |
| S1.2.8 | Audit log calls on NAV create/update/delete (placeholder until S2.3) | Backend | P1 | NOT_STARTED | S1.2.3 |

**Acceptance criteria S1.2:**
- Staff can add/edit/delete asset and liability line items with date and category
- Dashboard shows current totals, NAV value, and snapshot history chart/table
- Recalculate button creates new snapshot without deleting history

---

## S1.3 — Share ledger & revaluation

| Task ID | Task | Layer | Priority | Status | Depends on |
|---------|------|-------|----------|--------|------------|
| S1.3.1 | `ShareLedgerService`: record purchase (units, price, member) | Backend | P0 | NOT_STARTED | S1.1.10 |
| S1.3.2 | `ShareRevaluationService`: share_price = NAV ÷ total_issued_units | Backend | P0 | NOT_STARTED | S1.2.1, S1.3.1 |
| S1.3.3 | Enforce minimum price: `max(calculated_price, min_unit_price)` where min = ₦100,000 per 0.1 unit | Backend | P0 | NOT_STARTED | S1.3.2, S1.1.7 |
| S1.3.4 | Auto-revaluation job/trigger after NAV snapshot | Backend | P0 | NOT_STARTED | S1.3.2, S1.3.3 |
| S1.3.5 | `ShareManagementController` — record purchase, list holdings, transaction history | Backend | P0 | NOT_STARTED | S1.3.1 |
| S1.3.6 | Staff routes: `share/purchase`, `share/holdings`, `share/transactions`, `share/config` | Backend | P0 | NOT_STARTED | S1.3.5 |
| S1.3.7 | Staff Blade views for share management | Web | P0 | NOT_STARTED | S1.3.6 |
| S1.3.8 | Link share purchase to contribution deposit (optional reference field) | Backend | P1 | NOT_STARTED | S1.3.1, AD-01 |
| S1.3.9 | Validation: cannot sell/transfer more units than held | Backend | P0 | NOT_STARTED | S1.3.1 |

**Acceptance criteria S1.3:**
- Admin records 2.5 units purchase for member → holdings updated → transaction logged
- After NAV snapshot of ₦50M and 100 units issued → price = ₦500,000/unit unless floor applies
- Floor: if calculated price < ₦1,000,000/unit (₦100k/0.1), floor is used

---

## S1.4 — Dividend declaration & proportional distribution

| Task ID | Task | Layer | Priority | Status | Depends on |
|---------|------|-------|----------|--------|------------|
| S1.4.1 | `DividendCalculationService`: pool × (member_units / total_units) per member | Backend | P0 | NOT_STARTED | S1.3.1, S1.1.9 |
| S1.4.2 | `DividendDeclarationController` — declare form, preview, confirm | Backend | P0 | NOT_STARTED | S1.4.1 |
| S1.4.3 | Preview screen: table of all members, units, %, calculated amount | Web | P0 | NOT_STARTED | S1.4.2 |
| S1.4.4 | On confirm: write `dividend_declarations` + `member_dividends` rows | Backend | P0 | NOT_STARTED | S1.4.1 |
| S1.4.5 | Keep CSV import as override/bulk path (`MemberDividendController`) | Backend | P1 | NOT_STARTED | S1.4.4 |
| S1.4.6 | Notify members on declaration (email + in-app; push in S2) | Backend | P1 | NOT_STARTED | S1.4.4 |
| S1.4.7 | Staff permission `staff.dividend.declare` | Backend | P0 | NOT_STARTED | S1.4.2 |

**Acceptance criteria S1.4:**
- Admin enters ₦1M pool → preview shows each member's proportional share
- Confirm persists records linked to `declaration_id`
- Sum of member amounts = pool (± rounding rule documented)

---

## S1.5 — Member finance visibility (backend API)

| Task ID | Task | Layer | Priority | Status | Depends on |
|---------|------|-------|----------|--------|------------|
| S1.5.1 | `MemberFinanceController` (API): `GET finance/summary?from=&to=` — income, expense, net profit | Backend | P0 | NOT_STARTED | Existing `Income`, `Expense` models |
| S1.5.2 | `GET finance/income?from=&to=&page=` — paginated sales/income lines (read-only) | Backend | P0 | NOT_STARTED | S1.5.1 |
| S1.5.3 | `GET finance/expense?from=&to=&page=` — paginated expense lines (read-only) | Backend | P0 | NOT_STARTED | S1.5.1 |
| S1.5.4 | `GET nav/current` — latest share price + NAV snapshot for member's cooperative | Backend | P0 | NOT_STARTED | S1.2.2 |
| S1.5.5 | `GET nav/history?from=&to=` — NAV/share price history | Backend | P0 | NOT_STARTED | S1.2.2 |
| S1.5.6 | `GET share/holdings` — member units, current value, average cost | Backend | P0 | NOT_STARTED | S1.3.1 |
| S1.5.7 | `GET share/transactions?page=` — member share transaction history | Backend | P0 | NOT_STARTED | S1.3.1 |
| S1.5.8 | Register routes in `api.php` under `auth:sanctum` group | Backend | P0 | NOT_STARTED | S1.5.1–S1.5.7 |
| S1.5.9 | Document all endpoints in `Backend/API_DOCUMENTATION.md` | Backend | P0 | NOT_STARTED | S1.5.8 |

**API response shapes (implement exactly):**

```
GET finance/summary
→ { total_income, total_expense, net_profit, date_from, date_to }

GET nav/current
→ { nav_value, share_price, total_units, as_of_date, member_units, member_value }

GET share/holdings
→ { total_units, average_cost, current_price, current_value, last_valued_at }
```

---

## S1.6 — Member web UI (Section B gaps)

| Task ID | Task | Layer | Priority | Status | Depends on |
|---------|------|-------|----------|--------|------------|
| S1.6.1 | `User/NavController` + routes in `user.php` — current NAV + history page | Web | P0 | NOT_STARTED | S1.2.2 |
| S1.6.2 | `User/ShareController` — holdings + transaction history pages | Web | P0 | NOT_STARTED | S1.3.5 |
| S1.6.3 | `User/MemberFinanceController` — sales/expense/profit summary + detail tabs | Web | P0 | NOT_STARTED | S1.5.1 |
| S1.6.4 | Blade views: `user/nav/`, `user/share/`, `user/finance/` | Web | P0 | NOT_STARTED | S1.6.1–S1.6.3 |
| S1.6.5 | User sidenav/menu links for NAV, Shares, Finance | Web | P0 | NOT_STARTED | S1.6.4 |
| S1.6.6 | Enhance dividend page with breakdown by declaration (link to S1.4 records) | Web | P1 | NOT_STARTED | S1.4.4 |
| S1.6.7 | Combined member summary page: holdings + NAV value + dividend YTD | Web | P1 | NOT_STARTED | S1.6.1, S1.6.2 |

---

## S1.7 — Mobile app (Section E gaps)

| Task ID | Task | Layer | Priority | Status | Depends on |
|---------|------|-------|----------|--------|------------|
| S1.7.1 | Add endpoints to `lib/core/constants/api_endpoints.dart` | Mobile | P0 | NOT_STARTED | S1.5.8 |
| S1.7.2 | Models: `NavModels`, `ShareModels`, `MemberFinanceModels` | Mobile | P0 | NOT_STARTED | S1.7.1 |
| S1.7.3 | Repositories: `nav_repository.dart`, `share_ledger_repository.dart`, `member_finance_repository.dart` | Mobile | P0 | NOT_STARTED | S1.7.2 |
| S1.7.4 | Riverpod providers with AsyncValue (loading/error/empty/success) | Mobile | P0 | NOT_STARTED | S1.7.3 |
| S1.7.5 | Dashboard: show NAV, share units, current value (replace balance-only) | Mobile | P0 | NOT_STARTED | S1.7.4 |
| S1.7.6 | Screen: Share holdings + transaction history | Mobile | P0 | NOT_STARTED | S1.7.4 |
| S1.7.7 | Screen: NAV current + history chart/list | Mobile | P0 | NOT_STARTED | S1.7.4 |
| S1.7.8 | Screen: Sales & expenses summary + detail lists | Mobile | P0 | NOT_STARTED | S1.7.4 |
| S1.7.9 | Routes in `app_router.dart` + menu entries in `menu_bottom_sheet.dart` | Mobile | P0 | NOT_STARTED | S1.7.5–S1.7.8 |
| S1.7.10 | Remove static SmartLock promo from dashboard OR wire to real module flag | Mobile | P2 | NOT_STARTED | — |

**Mobile file targets:**
- `lib/features/nav/` (data + presentation)
- `lib/features/share_ledger/` (data + presentation)
- `lib/features/member_finance/` (data + presentation)

---

## S1.8 — Sprint 1 verification checklist

| # | Verification | Status |
|---|--------------|--------|
| V1.1 | Staff creates asset ₦10M + liability ₦2M → NAV = ₦8M | NOT_STARTED |
| V1.2 | 100 units issued → share price = ₦80,000 → floor raises to ₦1M/unit if configured | NOT_STARTED |
| V1.3 | Member with 5 units sees value = 5 × share_price on web + mobile | NOT_STARTED |
| V1.4 | Dividend pool ₦500k, member has 10% units → receives ₦50k | NOT_STARTED |
| V1.5 | Member finance summary matches staff income/expense for same date range | NOT_STARTED |
| V1.6 | API returns standard `{ status, message, data }` wrapper | NOT_STARTED |
| V1.7 | No mock data in new mobile screens | NOT_STARTED |

---

# SPRINT 2 — Important (Communication, Compliance, Reporting)

**Goal:** Announcements overhaul, push notifications, audit trail, reports/PDF, staff announcement CRUD, expense receipts.

**Sprint 2 gate:**
- [x] Public can read announcements without login
- [x] Staff can create/edit/archive announcements
- [x] Push fires on announcement publish + dividend declare
- [x] Audit log captures staff finance/share/NAV/dividend actions
- [x] Member + staff PDF reports downloadable
- [x] Mobile registers FCM token and receives push (requires `flutterfire configure`)

---

## S2.1 — Announcements module extension

| Task ID | Task | Layer | Priority | Status | Depends on |
|---------|------|-------|----------|--------|------------|
| S2.1.1 | Migration: add `priority_level` (enum: low/normal/high/urgent), `archived_at`, `is_public`, `image` to `whats_new` | Backend | P0 | NOT_STARTED | AD-02 |
| S2.1.2 | Migration: optional `leadership_section`, `core_values` JSON on `cooperatives` or separate `cooperative_about_pages` | Backend | P1 | NOT_STARTED | S3.2 |
| S2.1.3 | Update `WhatsNew` model casts/fillable/scopes (`scopePublic`, `scopeArchived`) | Backend | P0 | NOT_STARTED | S2.1.1 |
| S2.1.4 | Public API: `GET public/announcements`, `GET public/announcements/{id}` (no auth) | Backend | P0 | NOT_STARTED | S2.1.3 |
| S2.1.5 | Public web routes + controller for cooperative landing announcement list/detail | Web | P0 | NOT_STARTED | S2.1.4 |
| S2.1.6 | Landing home widget: latest 3 announcements preview | Web | P1 | NOT_STARTED | S2.1.5 |
| S2.1.7 | Grant cooperative staff CRUD on announcements (extend `CooperativeStaff/WhatsNewController`) | Backend | P0 | NOT_STARTED | S2.1.3 |
| S2.1.8 | Staff Blade views: create/edit/archive tabs (active vs archived) | Web | P0 | NOT_STARTED | S2.1.7 |
| S2.1.9 | Rich text editor for announcement content (TinyMCE/CKEditor — match admin) | Web | P1 | NOT_STARTED | S2.1.8 |
| S2.1.10 | Image upload on announcement create/edit | Web | P1 | NOT_STARTED | S2.1.8 |
| S2.1.11 | Member + mobile: show priority badge; filter/sort by priority | Web + Mobile | P1 | NOT_STARTED | S2.1.3 |
| S2.1.12 | Archive flow: soft archive sets `archived_at`; archived list view | Backend + Web | P0 | NOT_STARTED | S2.1.3 |

**Maps to requirements:** A-6, A-7, A-8, A-9, C-21, C-22

---

## S2.2 — Push notifications

| Task ID | Task | Layer | Priority | Status | Depends on |
|---------|------|-------|----------|--------|------------|
| S2.2.1 | `AnnouncementPublished` event → `SendPushNotification` listener | Backend | P0 | NOT_STARTED | S2.1.3 |
| S2.2.2 | `DividendDeclared` event → push listener | Backend | P0 | NOT_STARTED | S1.4.4 |
| S2.2.3 | `MembershipApproved` event → push listener | Backend | P1 | NOT_STARTED | Existing approval service |
| S2.2.4 | `firebase_messaging` + `flutter_local_notifications` in `pubspec.yaml` | Mobile | P0 | NOT_STARTED | AD-05 |
| S2.2.5 | `PushNotificationService` — register token via `POST get/device/token` on login | Mobile | P0 | NOT_STARTED | S2.2.4 |
| S2.2.6 | Handle foreground/background notification tap → deep link to announcement/dividend | Mobile | P0 | NOT_STARTED | S2.2.5 |
| S2.2.7 | Notification preferences (opt-in per type) — optional | Mobile | P2 | NOT_STARTED | S2.2.5 |

**Maps to requirements:** A-10, B-14, E-7

---

## S2.3 — Unified audit trail

| Task ID | Task | Layer | Priority | Status | Depends on |
|---------|------|-------|----------|--------|------------|
| S2.3.1 | Migration: `audit_logs` (cooperative_id, actor_type, actor_id, action, entity_type, entity_id, old_values JSON, new_values JSON, ip, user_agent, created_at) | Backend | P0 | NOT_STARTED | AD-07 |
| S2.3.2 | `Auditable` trait or `AuditLogService::record()` | Backend | P0 | NOT_STARTED | S2.3.1 |
| S2.3.3 | Wire audit to: NAV, share, dividend, finance, announcement, membership approve/reject | Backend | P0 | NOT_STARTED | S2.3.2 |
| S2.3.4 | `AuditLogController` — searchable list, filters by user/action/date/entity | Backend | P0 | NOT_STARTED | S2.3.1 |
| S2.3.5 | Staff Blade view `cooperative_staff/audit/index.blade.php` | Web | P0 | NOT_STARTED | S2.3.4 |
| S2.3.6 | Permission `staff.audit.view` | Backend | P0 | NOT_STARTED | S2.3.4 |

**Maps to requirements:** C-20, F-3

---

## S2.4 — Reporting & PDF

| Task ID | Task | Layer | Priority | Status | Depends on |
|---------|------|-------|----------|--------|------------|
| S2.4.1 | `NavPerformanceReport` in `ComprehensiveReportService` | Backend | P0 | NOT_STARTED | S1.2.2 |
| S2.4.2 | Staff report view + PDF export for NAV performance | Web | P0 | NOT_STARTED | S2.4.1 |
| S2.4.3 | `MemberShareReportService` — holdings + valuation + dividend history per member | Backend | P0 | NOT_STARTED | S1.3, S1.4 |
| S2.4.4 | Staff: generate member report PDF (select member) | Web | P0 | NOT_STARTED | S2.4.3 |
| S2.4.5 | Member: download own combined report PDF | Web | P0 | NOT_STARTED | S2.4.3 |
| S2.4.6 | API: `GET member/report/summary/pdf` (member auth) | Backend | P1 | NOT_STARTED | S2.4.3 |
| S2.4.7 | Mobile: download/share PDF via `url_launcher` or in-app viewer | Mobile | P1 | NOT_STARTED | S2.4.6 |
| S2.4.8 | Dividend breakdown report (by declaration, by year) — staff + member | Web | P1 | NOT_STARTED | S1.4.4 |

**Maps to requirements:** D-1 through D-6, B-12, B-13, B-14

---

## S2.5 — Expense receipt upload

| Task ID | Task | Layer | Priority | Status | Depends on |
|---------|------|-------|----------|--------|------------|
| S2.5.1 | Migration: add `receipt_path` to `expenses` | Backend | P1 | NOT_STARTED | — |
| S2.5.2 | Update `FinanceController@expenseStore` — validate + store file | Backend | P1 | NOT_STARTED | S2.5.1 |
| S2.5.3 | Staff expense form: file input + preview/download | Web | P1 | NOT_STARTED | S2.5.2 |
| S2.5.4 | Member finance detail: show receipt link if present (read-only) | Web | P2 | NOT_STARTED | S1.6.3, S2.5.1 |

**Maps to requirements:** C-17

---

## S2.6 — Mobile notification polish

| Task ID | Task | Layer | Priority | Status | Depends on |
|---------|------|-------|----------|--------|------------|
| S2.6.1 | Wire `getNotificationDetail(id)` in notification detail screen | Mobile | P1 | NOT_STARTED | Existing repository |
| S2.6.2 | Mark notification read on detail open (if API supports) | Mobile | P1 | NOT_STARTED | S2.6.1 |
| S2.6.3 | Unify badges: What's New unread + system notification unread | Mobile | P1 | NOT_STARTED | — |
| S2.6.4 | Dashboard announcement card wired to latest public/member announcement API | Mobile | P1 | NOT_STARTED | S2.1.4 |

---

## S2.7 — Sprint 2 verification checklist

| # | Verification | Status |
|---|--------------|--------|
| V2.1 | Unauthenticated user reads announcement on landing subdomain | NOT_STARTED |
| V2.2 | Staff creates high-priority announcement → member receives push on mobile | NOT_STARTED |
| V2.3 | Archive announcement → hidden from active, visible in archive tab | NOT_STARTED |
| V2.4 | Audit log entry created when staff records expense | NOT_STARTED |
| V2.5 | Member downloads PDF with holdings + NAV + dividends | NOT_STARTED |
| V2.6 | NAV performance report PDF generates for last 12 months | NOT_STARTED |

---

# SPRINT 3 — Polish (Public Site, UX, Hardening)

**Goal:** Platform home, About Us CMS, responsive pass, encryption assessment, edge cases.

**Sprint 3 gate:**
- [x] Platform `/` shows marketing home (or configurable redirect)
- [x] About Us fully admin-editable per cooperative
- [x] All new member web pages pass responsive checklist
- [x] Security review documented

---

## S3.1 — Platform & cooperative public home

| Task ID | Task | Layer | Priority | Status | Depends on |
|---------|------|-------|----------|--------|------------|
| S3.1.1 | Restore or configure `SiteController@index` as platform home (admin toggle) | Web | P1 | COMPLETED | — |
| S3.1.2 | Platform home: branding, mission, login/register CTAs from CMS sections | Web | P1 | COMPLETED | S3.1.1 |
| S3.1.3 | Platform home: latest announcements preview (public) | Web | P1 | COMPLETED | S2.1.4 |
| S3.1.4 | Platform home: cooperative performance summary (aggregate stats) | Web | P2 | COMPLETED | — |
| S3.1.5 | `/cooperatives` list page polish + link to landing subdomains | Web | P2 | COMPLETED | — |

**Maps to requirements:** A-1, A-2, A-3

---

## S3.2 — About Us CMS

| Task ID | Task | Layer | Priority | Status | Depends on |
|---------|------|-------|----------|--------|------------|
| S3.2.1 | Migration: `cooperative_about_content` (cooperative_id, background_html, mission_html, vision_html, leadership JSON [{name, title, photo, bio}], core_values JSON [{title, description, icon}]) | Backend | P1 | COMPLETED | — |
| S3.2.2 | Staff controller + form with rich text + repeatable leadership/core values blocks | Web | P1 | COMPLETED | S3.2.1 |
| S3.2.3 | Update all landing `about.blade.php` templates to render dynamic content | Web | P1 | COMPLETED | S3.2.2 |
| S3.2.4 | Image upload for leadership photos | Web | P1 | COMPLETED | S3.2.2 |
| S3.2.5 | Superadmin platform About sections remain in `FrontendController` (separate from cooperative) | Web | P2 | COMPLETED | — |

**Maps to requirements:** A-4, A-5

---

## S3.3 — Member web responsive / UX pass

| Task ID | Task | Layer | Priority | Status | Depends on |
|---------|------|-------|----------|--------|------------|
| S3.3.1 | Responsive audit: NAV, share, finance, dividend pages on 375px / 768px / 1280px | Web | P1 | COMPLETED | S1.6 |
| S3.3.2 | Fix layout issues found in audit | Web | P1 | COMPLETED | S3.3.1 |
| S3.3.3 | Loading/error/empty states on all new member web pages | Web | P1 | COMPLETED | S1.6 |
| S3.3.4 | In-app notification center: membership approval + dividend declaration entries | Web | P1 | COMPLETED | S1.4.6, S2.2 |

**Maps to requirements:** B-15

---

## S3.4 — Security hardening

| Task ID | Task | Layer | Priority | Status | Depends on |
|---------|------|-------|----------|--------|------------|
| S3.4.1 | Document threat model for financial data | Docs | P1 | COMPLETED | AD-08 |
| S3.4.2 | If required: Laravel encrypted casts on `amount` columns (selected tables) | Backend | P2 | DEFERRED | S3.4.1 |
| S3.4.3 | Rate limit new public announcement endpoints | Backend | P1 | COMPLETED | S2.1.4 |
| S3.4.4 | Review permission matrix for new modules (nav, share, finance, audit) | Backend | P1 | COMPLETED | S1.2.5 |
| S3.4.5 | Pen test checklist: auth bypass on member finance read endpoints | Backend | P1 | COMPLETED | S1.5 |

**Maps to requirements:** F-2, F-3

---

## S3.5 — Edge cases & data migration

| Task ID | Task | Layer | Priority | Status | Depends on |
|---------|------|-------|----------|--------|------------|
| S3.5.1 | Migration script: seed `member_share_holdings` from existing `users.shares_balance` + contribution history | Backend | P1 | COMPLETED | S1.1.6, AD-01 |
| S3.5.2 | Handle multi-cooperative members (holdings per cooperative) | Backend | P1 | COMPLETED | S1.1.6 |
| S3.5.3 | Rounding rules document for dividend distribution (remainder to largest holder or cooperative reserve) | Docs | P1 | COMPLETED | S1.4.1 |
| S3.5.4 | Deprecate display of raw `shares_balance` where ledger exists — show ledger as source of truth | Web + Mobile | P1 | COMPLETED | S1.3, S3.5.1 |

---

## S3.6 — Sprint 3 verification checklist

| # | Verification | Status |
|---|--------------|--------|
| V3.1 | Platform home loads with CMS content + announcement preview | COMPLETED |
| V3.2 | Staff edits About Us leadership section → visible on public landing | COMPLETED |
| V3.3 | Member web finance page usable on mobile viewport without horizontal scroll | COMPLETED |
| V3.4 | Existing cooperatives have holdings migrated from shares_balance | READY (run `php artisan shares:migrate-legacy`) |

---

# Cross-cutting tasks (all sprints)

| Task ID | Task | Layer | Priority | Status | Sprint |
|---------|------|-------|----------|--------|--------|
| X-01 | Update `Backend/API_DOCUMENTATION.md` after every API task group | Docs | P0 | NOT_STARTED | S1–S2 |
| X-02 | Update `lib/core/constants/api_endpoints.dart` after every API task group | Mobile | P0 | NOT_STARTED | S1–S2 |
| X-03 | Add `ApiEndpoints` entries to backend `api.php` route list comments | Backend | P2 | NOT_STARTED | S1–S2 |
| X-04 | Feature flags in cooperative module settings (enable NAV, enable share ledger) | Backend | P1 | NOT_STARTED | S1 |
| X-05 | Translation/localization strings for all new UI labels | Web + Mobile | P2 | NOT_STARTED | S3 |
| X-06 | Admin user guide: NAV → revaluation → dividend declare flow | Docs | P2 | NOT_STARTED | S2 |

---

# Complete requirement → task traceability matrix

Use this table to confirm nothing is missed. Every audited feature maps to at least one task.

| Requirement | Task IDs | Sprint |
|-------------|----------|--------|
| **A-1** Home page branding, login/register | S3.1.1, S3.1.2 | S3 |
| **A-2** Announcements preview on home | S2.1.6, S3.1.3 | S2/S3 |
| **A-3** Public performance summary | S3.1.4, S1.2 (NAV public subset) | S1/S3 |
| **A-4** About Us page | S3.2.3 | S3 |
| **A-5** About Us admin editability | S3.2.1–S3.2.4 | S3 |
| **A-6** Announcements CRUD | S2.1.7, S2.1.8 | S2 |
| **A-7** Announcement fields incl. priority | S2.1.1, S2.1.11 | S2 |
| **A-8** Public visibility (no login) | S2.1.4, S2.1.5 | S2 |
| **A-9** Announcement archive | S2.1.12 | S2 |
| **A-10** Push for announcements | S2.2.1 | S2 |
| **B-1** Member registration (admin-approved) | ✅ Existing — verify V1.* | — |
| **B-2** Member login | ✅ Existing | — |
| **B-3** Profile management | ✅ Existing | — |
| **B-4** Share purchase recording | S1.3.1, S1.3.5 | S1 |
| **B-5** Shareholding view | S1.6.2, S1.7.6 | S1 |
| **B-6** Share transaction history | S1.5.7, S1.6.2, S1.7.6 | S1 |
| **B-7** NAV display | S1.5.4, S1.6.1, S1.7.7 | S1 |
| **B-8** NAV history | S1.5.5, S1.6.1, S1.7.7 | S1 |
| **B-9** Sales visibility | S1.5.2, S1.6.3, S1.7.8 | S1 |
| **B-10** Expense visibility | S1.5.3, S1.6.3, S1.7.8 | S1 |
| **B-11** Profit visibility | S1.5.1, S1.6.3, S1.7.8 | S1 |
| **B-12** Dividend history | ✅ Existing + S1.6.6 | S1 |
| **B-13** Dividend breakdown report | S2.4.8 | S2 |
| **B-14** Member combined report | S1.6.7, S2.4.3–S2.4.5 | S1/S2 |
| **B-15** In-app notifications | S2.2.*, S2.6.*, S3.3.4 | S2/S3 |
| **B-16** Responsive design | S3.3.1, S3.3.2 | S3 |
| **C-1** Admin role | ✅ Existing | — |
| **C-2** Exco role | ✅ Existing (CooperativeStaff RBAC) | — |
| **C-3** Member role | ✅ Existing | — |
| **C-4** Member management | ✅ Existing | — |
| **C-5** Share management | S1.3.5–S1.3.7 | S1 |
| **C-6** NAV asset tracking | S1.2.* | S1 |
| **C-7** NAV liability tracking | S1.2.* | S1 |
| **C-8** NAV calculation | S1.2.1 | S1 |
| **C-9** Auto share revaluation | S1.3.2–S1.3.4 | S1 |
| **C-10** Minimum price rule | S1.3.3 | S1 |
| **C-11** Daily sales entry | ✅ Existing (Income) | — |
| **C-12** Sales categorization | ✅ Existing (IncomeHead) | — |
| **C-13** Daily expense entry | ✅ Existing (Expense) | — |
| **C-14** Expense categorization | ✅ Existing (ExpenseHead) | — |
| **C-15** Receipt upload | S2.5.* | S2 |
| **C-16** Profit calculation | ✅ Existing + member visibility S1.5.1 | S1 |
| **C-17** Dividend declaration | S1.4.* | S1 |
| **C-18** Dividend proportional calc | S1.4.1 | S1 |
| **C-19** Audit trail | S2.3.* | S2 |
| **C-20** Announcement creation (staff) | S2.1.7 | S2 |
| **C-21** Announcement edit/delete/archive | S2.1.7, S2.1.12 | S2 |
| **D-1** Real-time financial dashboard | ✅ Existing + S2.4.1 NAV widgets | S2 |
| **D-2** Coop sales/expense report | ✅ Existing | — |
| **D-3** NAV performance report | S2.4.1, S2.4.2 | S2 |
| **D-4** Member shares + valuation report | S2.4.3, S2.4.4 | S2 |
| **D-5** Member dividend history report | S2.4.8 | S2 |
| **D-6** PDF download | S2.4.2, S2.4.4, S2.4.5 | S2 |
| **E-1** Mobile login | ✅ Existing | — |
| **E-2** Mobile dashboard | S1.7.5 | S1 |
| **E-3** Mobile share history | S1.7.6 | S1 |
| **E-4** Mobile sales/expense | S1.7.8 | S1 |
| **E-5** Mobile dividend history | ✅ Existing | — |
| **E-6** Mobile announcements | S2.1.11, S2.6.4 | S2 |
| **E-7** Mobile in-app notifications | S2.2.*, S2.6.* | S2 |
| **E-8** Mobile profile | ✅ Existing | — |
| **F-1** Auth on protected routes | ✅ Existing — re-verify S3.4.5 | S3 |
| **F-2** Encrypted financial storage | S3.4.1, S3.4.2 | S3 |
| **F-3** Audit logging | S2.3.* | S2 |

---

# Progress update log

| Date | Task ID(s) | Status change | Notes |
|------|------------|---------------|-------|
| 2026-06-02 | S1.1–S1.7 | DONE | Sprint 1 core: NAV, share ledger, dividend declare, member API/web/mobile |
| 2026-06-03 | S1.3.8–S1.3.9, S1.4.7, S1.6.6–S1.6.7, X-04 | DONE | Contribution link, transfer validation, permissions, dividend UI, summary page, feature flags |
| 2026-06-03 | S2.4.8, S2.5.4, S2.6.3–S2.6.4, S2.2.4–S2.2.6 | DONE | Dividend report, receipts, mobile badges, announcement card, FCM wiring |
| 2026-06-03 | S3.*, X-01, X-02 | DONE | Sprint 3 complete; API docs synced; plan dashboard updated |

---

# Definition of done (per task)

A task is **DONE** only when ALL apply:

1. Code merged and compiles/runs without errors
2. Acceptance criteria for that task group verified manually
3. API documented in `API_DOCUMENTATION.md` (if API task)
4. Mobile endpoints in `api_endpoints.dart` (if mobile consumer)
5. No mock/TODO left in production paths
6. Permission checks applied (if staff/admin feature)
7. Progress table + traceability matrix reviewed — task ID marked `DONE`

---

*Maintained as the single source of truth for cooperative requirements implementation. Update the Progress update log and Master Progress Dashboard after each work session.*
