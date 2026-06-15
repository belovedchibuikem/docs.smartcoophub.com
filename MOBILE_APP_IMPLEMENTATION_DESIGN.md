# SmartCoopHub Mobile App Implementation Design

**Document Version:** 1.0  
**Date:** March 2025  
**Purpose:** Implementation specification for aligning the Flutter mobile app with the backend user area design (dashboard, rotational contribution, registration progress, cooperative management).

---

## Table of Contents

1. [Executive Summary](#1-executive-summary)
2. [Backend Dashboard Design Analysis](#2-backend-dashboard-design-analysis)
3. [Registration Progress Implementation](#3-registration-progress-implementation)
4. [Cooperative Screens & Flows](#4-cooperative-screens--flows)
5. [Rotational Contribution Implementation](#5-rotational-contribution-implementation)
6. [Dashboard Implementation Specification](#6-dashboard-implementation-specification)
7. [Gap Analysis: Backend vs Mobile App](#7-gap-analysis-backend-vs-mobile-app)
8. [Implementation Priority & Phases](#8-implementation-priority--phases)
9. [API Endpoints Reference](#9-api-endpoints-reference)
10. [Web-to-API Route Analysis](#10-web-to-api-route-analysis)
11. [Screen Specifications](#11-screen-specifications)

---

## 1. Executive Summary

The SmartCoopHub backend (Laravel) implements a comprehensive user area with:

- **Dashboard** with cooperative switcher, registration progress, module-aware widgets
- **Registration Progress** (7-step profile completion)
- **Cooperative Management** (switch, browse, join, set primary; max 3 cooperatives/groups)
- **Rotational Contribution** with view, filtering, migration API, installment logs

The mobile app (Flutter) has design screens for dashboard, contributions (general, shares, Smart Esusu, Smart Target), Smart Lookup, loans, etc., but **lacks** the above backend features. This document specifies how to implement these for mobile.

---

## 2. Backend Dashboard Design Analysis

### 2.1 Backend Dashboard Structure (from `templates/basic/user/dashboard.blade.php`)

The backend dashboard is structured in this order:

| Section | Condition | Content |
|---------|-----------|---------|
| **KYC Verification** | Always shown if not verified | Banner: "KYC Verification required" or "KYC Verification pending" with link |
| **Cooperative Switcher** | If user has cooperatives | Active Cooperative dropdown + Manage + Join Another |
| **No Cooperatives** | If user has 0 cooperatives | CTA: "Join a Cooperative or Group" with Browse button |
| **Profile Completion** | If `onboardingProgress.overall_progress` < 100% | Progress bar + 7 completion steps |
| **Referral Link** | If `modules.referral_system` enabled | Copy referral link |
| **General Data** | Always | Member ID, Wallet Number, Total Subscription |
| **Wallet** | Always | Wallet Balance, Total Deposit, Withdrawals (if modules enabled) |
| **General Contribution** | If `modules.general_contribution` | Savings, Shares, Total Contribution |
| **Loan** | If `modules.loan` | Loan Granted, Loan Repaid, Loan Balance |
| **Smart LockUp** | If `modules.fdr` | Fund Locked Up, Lock Up Interest, etc. |
| **Smart Target** | If `modules.target_contribution` | Total Target, Target Withdrawal, Target Balance |
| **Smart Esusu** | If `modules.esusu_contribution` | Total Esusu, Esusu Withdrawal, Esusu Balance |
| **Smart Investment** | If `modules.investment_contribution` | Total Investment, Investment Withdrawal, Investment Balance |
| **Latest Credits** | Always | Table of 5 recent credit transactions |
| **Latest Debits** | Always | Table of 5 recent debit transactions |

### 2.2 Key Data Sources (Backend `UserController@home`)

- `$user` – auth user with `cooperative`, `cooperatives`, `onboardingProgress`
- `$activeCooperativeId` – from `CooperativeSwitchService::getActiveCooperativeId()`
- `$onboardingProgress` – from `OnboardingProgressService` (7 steps)
- `$userCooperatives` – from `CooperativeSwitchService::getUserCooperatives()`
- `$canJoinCooperative` – `$user->canJoinCooperative()` (active count < 3)
- `$widget` – dashboard metrics keyed by module
- `$credits` / `$debits` – latest 5 each
- `$cooperative_general_settings->modules` – toggles for each section

### 2.3 Wallet Balance (Cooperative-Specific)

Backend uses `getCooperativeWalletBalance($user->id, $activeCooperativeId)`. All dashboard metrics are scoped to `$activeCooperativeId`.

---

## 3. Registration Progress Implementation

### 3.1 Backend Onboarding Steps (7 Steps)

| Step | Field | Check |
|------|-------|-------|
| 1 | Country | `!empty($user->country_id)` |
| 2 | State | `!empty($user->state_id)` |
| 3 | LGA | `!empty($user->local_government_id)` |
| 4 | Next of Kin | KYC data contains next-of-kin field with value |
| 5 | Bank Details | `account_detail` has `bank_name`, `account_number`, `account_name` |
| 6 | KYC Verification | `$user->kv == Status::KYC_VERIFIED` |
| 7 | Profile Image | `!empty($user->image)` |

### 3.2 Progress Calculation

- `overall_progress` = (completed_steps / 7) * 100
- Shown only when `overall_progress < 100`
- CTA: "Complete Profile" → `user.profile.setting` (profile edit)

### 3.3 Mobile Implementation Requirements

1. **Profile Completion Widget**
   - Horizontal progress bar
   - List of 7 steps with check/fail icon per step
   - Link to Edit Profile / Profile Settings
   - Only visible when progress < 100%

2. **API Support**
   - Backend `/dashboard` returns `onboardingProgress` in dashboard response
   - User profile update API: `POST /profile-setting` with country, state, LGA, bank details, image
   - KYC APIs: `GET /kyc-form`, `POST /kyc-submit`
   - Next of Kin: `GET /next-of-kin` (returns existing data), `POST /next-of-kin` (full_name, relationship, phone, email?, address?)

3. **Screens Needed**
   - Profile Edit (partial exists as `edit_profile_screen_content.dart`)
   - Next of Kin setup (`/next-of-kin`, `next_of_kin_setup_screen_content.dart`)
   - Ensure fields: country, state, LGA, next of kin, bank details, profile image

---

## 4. Cooperative Screens & Flows

### 4.1 Backend Routes (Web)

| Route | Method | Action |
|-------|--------|--------|
| `user.cooperative.switch` | POST | Switch active cooperative |
| `user.cooperative.my` | GET | My Cooperatives |
| `user.cooperative.browse` | GET | Browse cooperatives to join |
| `user.cooperative.join` | POST | Join cooperative |
| `user.cooperative.set.primary` | POST | Set primary cooperative |
| `user.cooperative.list` | GET | JSON list (for dropdown) |

### 4.2 API Endpoints

| Endpoint | Method | Purpose |
|----------|--------|---------|
| `GET /cooperative/my` | GET | My cooperatives + active + can_join_more |
| `GET /cooperative/browse` | GET | Browse with filters (search, type, country_id, state_id, local_government_id) |
| `POST /cooperative/switch` | POST | Switch active cooperative |
| `POST /cooperative/join` | POST | Join new cooperative |
| `POST /cooperative/set-primary` | POST | Set primary cooperative |
| `GET /cooperative/list` | GET | Simplified list (for picker) |

### 4.3 Mobile Screen Specifications

#### 4.3.1 Cooperative Switcher (Dashboard Widget)

- **Location:** Top of dashboard, below header
- **When user has cooperatives:**
  - Title: "Active Cooperative"
  - Subtitle: "Switch between your cooperatives (X/3)" or "You belong to 1 cooperative"
  - Dropdown/Picker: cooperative name (show "Primary" badge if primary)
  - Actions: "Manage" → My Cooperatives screen, "Join Another" → Browse (if canJoinMore)
- **When user has 0 cooperatives:**
  - Title: "Join a Cooperative or Group"
  - Subtitle: "You can belong to up to 3 cooperatives or groups combined"
  - CTA: "Browse Cooperatives & Groups"

#### 4.3.2 My Cooperatives Screen

- **Route:** `/cooperative/my` or equivalent
- **Content:**
  - Header: "My Cooperatives & Groups"
  - If canJoinMore: CTA "Join Another Cooperative or Group"
  - List of cooperative cards:
    - Name, type badge (Cooperative/Group), Primary badge, Active badge
    - Code, Address, Email, Phone
    - Joined date
    - Actions: "Switch To This", "Set as Primary"
  - Empty state: "No Cooperatives or Groups" + "Browse Cooperatives & Groups"

#### 4.3.3 Browse Cooperatives Screen

- **Route:** `/cooperative/browse`
- **Filters:** Search, Type (All/Cooperatives/Groups), Country, State, LGA
- **Content:**
  - Header with "My Cooperatives" link
  - Limit notice: "You can join up to 3 cooperatives or groups. Currently: X/3"
  - Paginated list of cooperatives not yet joined
  - Each card: Name, Code, Address, State, LGA, Join button
- **Join flow:** Confirm → POST `/cooperative/join` → navigate to My Cooperatives

### 4.4 Cooperative Switching Flow

1. User selects cooperative from dropdown/picker
2. App calls `POST /cooperative/switch` with `cooperative_id`
3. Backend updates session `active_cooperative_id`
4. App invalidates dashboard/provider and refetches
5. All subsequent API calls use active cooperative from session (backend handles this)

---

## 5. Rotational Contribution Implementation

### 5.1 Backend Capabilities

- **View Rotational Contributions:** `GET /contribution/view/rotational`
- **Rotational Installment Logs:** `GET /contribution/rotational/instalment/logs/{loan_number}/{pool_id}`
- **Migration (historical):** `POST /rotational/migration/migrate`
- **Plans for migration:** `GET /rotational/migration/plans`
- **Rotational Auto-pay:** API exists (`RotationalAutoPayController`)

### 5.2 View Rotational API – Query Parameters

| Parameter | Type | Description |
|-----------|------|-------------|
| `status` | string | 1=Active, 2=Paid, 3=Rejected |
| `position_count` | string | single, multiple |
| `date_from` | date | YYYY-MM-DD |
| `date_to` | date | YYYY-MM-DD |
| `search` | string | Contribution number or plan name |
| `sort_by` | string | created_at, amount, status, contribution_number |
| `sort_order` | string | asc, desc |
| `per_page` | int | Default 15 |
| `page` | int | Page number |

### 5.3 Response Structure (Rotational)

```json
{
  "contributions": [...],
  "pagination": {...},
  "filters": {
    "status_options": [...],
    "position_options": [...],
    "sort_by_options": [...],
    "sort_order_options": [...]
  },
  "applied_filters": {...}
}
```

### 5.4 Mobile Implementation Requirements

1. **Rotational Contribution List Screen**
   - Route: e.g. `/contribution/rotational`
   - Filters: Status, Position count, Date range, Search, Sort
   - List of rotational contributions with: plan name, amount, status, next installment
   - Tap → detail/installment logs

2. **Rotational Contribution Detail Screen**
   - Show plan, amount, status, position(s)
   - Next installment date and amount
   - Auto-pay toggle (if API supports)
   - Make payment CTA
   - Installment history

3. **Contribution Plans Screen Integration**
   - Add "Rotational" tab/card if `modules.rotational_contribution` exists
   - Link to rotational list
   - Apply for new rotational (if plan exists)

4. **Dashboard Integration**
   - If rotational module enabled, add widget: Total Rotational, Next Due, etc. (align with backend widget structure when available)

### 5.5 Gap: Backend Dashboard vs Rotational

The backend basic template dashboard does **not** currently show a "Rotational Contribution" section in the widget blocks (unlike General, Loan, FDR, Target, Esusu, Investment). The API exists; mobile should add rotational as a contribution type alongside General, Shares, Target, Esusu, Investment.

### 5.6 Mobile Implementation (Completed)

- **Rotational List Screen** (`rotational-list`): Filters (status, position count, search), list of contributions with Pay CTA, tap → detail.
- **Rotational Detail Screen** (`rotational-detail`): Summary cards (Total Rollover, Pool Total, Participants), contribution info, pool board table (Name, Position, Collected ✓/✗, Amount), Post Contribution, Transactions, Auto-Pay Settings.
- **Pay Flow**: Rotational → Payment Method (2476-7364) with `contributionFromNodeId: rotational-contribution-payment` → Payment → Success → rotational-list.
- **Integration**: Rotational card in Contribution Plans, Active Contribution, Menu (Contributions section), Dashboard quick action.

---

## 6. Dashboard Implementation Specification

### 6.1 Mobile Dashboard – Required Additions

| Component | Priority | Description |
|-----------|----------|-------------|
| Cooperative Switcher | P0 | Widget at top; switch, manage, browse |
| Registration Progress | P0 | 7-step progress when &lt;100% |
| KYC Banner | P0 | If kv != verified |
| Member ID & Wallet Number | P1 | From `$user->account_number`, `$user->user_account_number` |
| Module-Aware Sections | P1 | Show/hide sections based on `cooperative_general_settings->modules` |
| Latest Credits/Debits | P1 | Replace or augment Recent Transaction |
| Referral Link | P2 | If referral module enabled |

### 6.2 Dashboard API Data Mapping

Backend `GET /dashboard` returns:

- `user`
- `dashboard_data` (widget keys)
- `latest_credits`
- `latest_debits`
- `filePath` (for images)

Mobile should:

- Store `active_cooperative_id` from session (or from cooperative/list response)
- Use `dashboard_data` for amounts
- Use `latest_credits` / `latest_debits` for transaction list
- Integrate cooperative switcher using `/cooperative/my` or `/cooperative/list` for dropdown options

### 6.3 Module Keys (Backend)

| Module | Key | Dashboard Section |
|--------|-----|-------------------|
| general_contribution | general_contribution | Savings, Shares, Total Contribution |
| loan | loan | Loan Granted, Repaid, Balance |
| fdr | fdr | Smart LockUp |
| target_contribution | target_contribution | Smart Target |
| esusu_contribution | esusu_contribution | Smart Esusu |
| investment_contribution | investment_contribution | Smart Investment |
| deposit | deposit | Total Deposit |
| withdraw | withdraw | Withdrawals |
| referral_system | referral_system | Referral link |

---

## 7. Gap Analysis: Backend vs Mobile App

### 7.1 Implemented in Mobile (Design/Flow)

- Splash, Onboarding slides, Welcome, Login, Sign Up, Forgot Password
- Profile (view, edit), Dashboard (balance, Smart Lock, quick actions, Loan Plans, Recent Transaction, Blogs)
- Contribution Plans, General Saving, Shares, Smart Esusu, Smart Target, Smart Lookup
- Payment flows, Transaction Statement, Request Statement
- Security, Change Password, Change PIN, Link Card, Withdrawal Bank
- Legal (Privacy, Terms), Get Help, Subscription
- Create Target flow, Investment Plans

### 7.2 Missing in Mobile (From Backend)

| Feature | Backend | Mobile |
|---------|---------|--------|
| Cooperative Switcher | ✅ | ❌ |
| Cooperative: My, Browse, Join, Set Primary | ✅ | ❌ |
| Registration/Profile Completion Progress | ✅ | ❌ |
| KYC Verification Banner | ✅ | ❌ |
| Member ID, Wallet Number on Dashboard | ✅ | ❌ |
| Rotational Contribution | ✅ API | ❌ |
| Module-aware dashboard sections | ✅ | ❌ (static) |
| Latest Credits/Debits (backend format) | ✅ | Partial (Recent Transaction) |
| Referral link widget | ✅ | ❌ |
| Withdraw Membership flow | ✅ | Partial (Withdrawal Bank exists) |
| Account Statement (full) | ✅ | ❌ |
| Subscription history | ✅ | Partial |
| Rotational migration | ✅ (staff/API) | N/A (admin) |

### 7.3 Other Backend Flows Not in Mobile Design

- **DPS (Deposit Premium Scheme)** – backend has `modules.dps`
- **Balance Transfer** – `transfer/history`
- **Login History** – `user.reports.logins`
- **OTP flows** – exist in backend; mobile has OTP screen but flow integration may vary
- **2FA** – backend routes exist; mobile design unclear
- **Policy pages** – FAQ, Privacy, Terms (may exist in legal screens)

---

## 8. Implementation Priority & Phases

### Phase 1 – Foundation (P0)

1. **Cooperative Switcher on Dashboard**
   - Fetch `GET /cooperative/my` or `/cooperative/list`
   - Implement dropdown/bottom sheet for switching
   - Call `POST /cooperative/switch` on selection
   - Invalidate dashboard state after switch

2. **My Cooperatives Screen**
   - Route + UI
   - List cooperatives, Switch, Set Primary actions

3. **Browse Cooperatives Screen**
   - Route + filters + list
   - Join flow with confirmation

4. **Registration Progress Widget**
   - Fetch onboarding progress from dashboard
   - 7-step checklist UI
   - Link to Profile Edit

5. **KYC Banner**
   - Show when `user.kv != 1`
   - Link to KYC form

### Phase 2 – Dashboard Completeness (P1)

1. Member ID, Wallet Number on dashboard
2. Module-aware sections (only show enabled modules)
3. Latest Credits/Debits using backend structure
4. Cooperative-specific wallet balance (ensure API uses active cooperative)

### Phase 3 – Rotational Contribution (P1)

1. Rotational contribution list screen
2. Filters and sort (using API params)
3. Rotational detail + installment logs
4. Make payment integration
5. Add rotational to contribution plans if module enabled

### Phase 4 – Polish (P2)

1. Referral link widget
2. Account Statement screen
3. Subscription history enhancements
4. Withdraw Membership flow completion

---

## 9. API Endpoints Reference

### Cooperative

| Method | Endpoint | Notes |
|--------|----------|-------|
| GET | `/cooperative/my` | My cooperatives, active_cooperative_id, can_join_more |
| GET | `/cooperative/browse` | Query: search, type, country_id, state_id, local_government_id, page |
| GET | `/cooperative/list` | Simplified list for picker |
| POST | `/cooperative/switch` | Body: `{ "cooperative_id": 2 }` |
| POST | `/cooperative/join` | Body: `{ "cooperative_id": 3 }` |
| POST | `/cooperative/set-primary` | Body: `{ "cooperative_id": 2 }` |

### Dashboard & User

| Method | Endpoint | Notes |
|--------|----------|-------|
| GET | `/dashboard` | Full dashboard data, widget, credits, debits |
| GET | `/user-info` | User profile |
| POST | `/profile-setting` | Update profile (country, state, LGA, bank, image) |

### Rotational Contribution

| Method | Endpoint | Notes |
|--------|----------|-------|
| GET | `/contribution/view/rotational` | Query: status, position_count, date_from, date_to, search, sort_by, sort_order, per_page, page |
| GET | `/contribution/rotational/instalment/logs/{contribution_number}/{pool_id}` | Installment history |
| GET | `/rotational/migration/plans` | Plans for migration (admin/staff) |
| POST | `/rotational/migration/migrate` | Migrate historical group (admin/staff) |

### KYC

| Method | Endpoint | Notes |
|--------|----------|-------|
| GET | `/kyc-form` | Form fields |
| POST | `/kyc-submit` | Submit KYC data |
| GET | `/kyc-data` | View submitted KYC |

### Registration & Public (Recommended – See Section 10)

| Method | Endpoint | Notes |
|--------|----------|-------|
| POST | `/check-availability` | Check email/username/mobile uniqueness (not yet in API) |
| GET | `/registration-status` | Check if registration is allowed (not yet in API) |
| POST | `/subscribe` | Newsletter subscribe (not yet in API) |
| POST | `/contact` | Contact form submit (not yet in API) |

---

## 10. Web-to-API Route Analysis

This section compares `web.php` and `user.php` routes with `api.php` to identify routes that need API equivalents for mobile app development.

### 10.1 Routes Already in API ✅

| Web Route | API Equivalent | Status |
|-----------|----------------|--------|
| POST register | POST /register | ✅ |
| GET show-registration-form (data) | GET /show-registration-form | ✅ Returns mobileCode, groups, cooperatives, countries, tracked_cooperative |
| POST login | POST /login | ✅ |
| GET logout | GET /logout | ✅ |
| Password reset (email, verify-code, reset) | POST /password/email, /password/verify-code, /password/reset | ✅ |
| GET dashboard | GET /dashboard | ✅ |
| GET referral-link | GET /referral-link | ✅ (authenticated) |
| GET referees | GET /referees | ✅ (authenticated, referral module) |
| POST get/device/token | POST /get/device/token | ✅ (authenticated) |
| Cooperative: my, browse, list, switch, join, set-primary | GET/POST /cooperative/* | ✅ |
| KYC, profile-setting, change-password | As documented | ✅ |

### 10.2 Routes in Web/User That Need API Conversion

| Web Route | File | Purpose | API Status |
|-----------|------|---------|------------|
| **POST check-mail** | SiteController@checkUser | Live validation during registration: check if email, mobile, or username already exists | ❌ Missing |
| **GET registration/disabled** | SiteController@registrationDisabled | Check if registration is allowed (returns view when disabled) | ❌ Missing |
| **POST subscribe** | SiteController@addSubscriber | Newsletter/email subscribe (public) | ❌ Missing |
| **POST contact** | SiteController@contactSubmit | Contact form submit (name, email, subject, message) | ❌ Missing |
| **POST device/token** | SiteController@storeDeviceToken | Store FCM device token | ✅ API has POST /get/device/token (auth) |
| **GET choose-registration** | RegisterController@showRegisterPanel | Show registration type picker (user/coop/affiliate) | N/A for member app |
| **GET cooperative-registration** / **POST cooperative-registration** | RegisterController / SiteController | Cooperative business registration | N/A for member app |

### 10.3 Recommended API Additions

#### 10.3.1 Check Availability (Registration Validation)

**Endpoint:** `POST /check-availability`  
**Auth:** None (public)  
**Purpose:** Live validation during registration form – check if email, username, or mobile is already taken.

**Request:**
```json
{
  "email": "user@example.com",
  "username": "johndoe",
  "mobile": "1234567890"
}
```
*(Send only the field(s) to check; at least one required.)*

**Response:**
```json
{
  "remark": "availability_check",
  "status": "success",
  "data": {
    "email": { "exists": false },
    "username": { "exists": true },
    "mobile": { "exists": false }
  }
}
```

**Web equivalent:** `POST /check-mail` (SiteController@checkUser)

---

#### 10.3.2 Registration Status

**Endpoint:** `GET /registration-status`  
**Auth:** None (public)  
**Purpose:** Check if user registration is allowed before showing registration screen.

**Response:**
```json
{
  "remark": "registration_status",
  "status": "success",
  "data": {
    "registration_allowed": true,
    "message": null
  }
}
```
When disabled: `registration_allowed: false`, `message: "Registration is currently disabled"`.

**Web equivalent:** `GET /registration/disabled` (redirect when `AllowRegistration` middleware blocks) + `general.reg` from general settings.

---

#### 10.3.3 Subscribe (Newsletter)

**Endpoint:** `POST /subscribe`  
**Auth:** None (public)  
**Purpose:** Newsletter/email subscription from landing or contact screen.

**Request:**
```json
{
  "email": "subscriber@example.com"
}
```

**Response:**
```json
{
  "remark": "subscribed",
  "status": "success",
  "message": { "success": ["Subscribed successfully"] }
}
```

**Web equivalent:** `POST /subscribe` (SiteController@addSubscriber)

---

#### 10.3.4 Contact Form Submit

**Endpoint:** `POST /contact`  
**Auth:** Optional (if authenticated, ticket links to user)  
**Purpose:** Submit contact/support request from mobile app.

**Request:**
```json
{
  "name": "John Doe",
  "email": "john@example.com",
  "subject": "App feedback",
  "message": "My message here"
}
```

**Response:**
```json
{
  "remark": "contact_submitted",
  "status": "success",
  "message": { "success": ["Ticket created successfully"] },
  "data": {
    "ticket_id": "TKT123456"
  }
}
```

**Web equivalent:** `POST /contact` (SiteController@contactSubmit) – creates SupportTicket + AdminNotification.

---

### 10.4 Dashboard API Enhancement

The current `GET /dashboard` response does **not** include:

- `onboarding_progress` (7-step completion)
- `user_cooperatives` (for cooperative switcher)
- `active_cooperative_id`
- `can_join_cooperative`
- `cooperative_general_settings->modules` (module toggles)

**Recommendation:** Extend the dashboard response to match the web `UserController@home`:

```json
{
  "data": {
    "user": {...},
    "dashboard_data": {...},
    "latest_credits": [...],
    "latest_debits": [...],
    "filePath": "...",
    "onboarding_progress": {
      "overall_progress": 75,
      "completed_steps": 5,
      "total_steps": 7,
      "country_completed": true,
      "state_completed": true,
      "lga_completed": false,
      "next_of_kin_completed": true,
      "bank_details_completed": true,
      "kyc_completed": false,
      "profile_image_completed": false
    },
    "user_cooperatives": [...],
    "active_cooperative_id": 1,
    "can_join_cooperative": true,
    "modules": {
      "general_contribution": true,
      "loan": true,
      "fdr": true,
      "target_contribution": true,
      "esusu_contribution": true,
      "investment_contribution": false,
      "deposit": true,
      "withdraw": true,
      "referral_system": true
    }
  }
}
```

**Alternative:** Mobile app calls `GET /cooperative/my` in addition to `/dashboard` for cooperative data. Onboarding progress would still need to be added to dashboard or a new `GET /onboarding-progress` endpoint.

---

### 10.5 Referral Link Integration

The referral link is already available:

- **Endpoint:** `GET /referral-link` (authenticated)
- **Response:** `{ "referral_link": "https://domain.com?reference=username" }`
- **Module:** Only when `referral_system` is enabled (`checkModule:referral_system`)

Mobile should show the referral widget on dashboard when `modules.referral_system` is true and allow copy/share.

---

### 10.6 Summary: Required Backend Changes for Mobile

| Priority | Action |
|----------|--------|
| P0 | Add `onboarding_progress`, `user_cooperatives`, `active_cooperative_id`, `can_join_cooperative`, `modules` to dashboard API response |
| P1 | Add `POST /check-availability` for registration validation |
| P1 | Add `GET /registration-status` for registration gate |
| P2 | Add `POST /subscribe` for newsletter |
| P2 | Add `POST /contact` for contact form |

---

## 11. Screen Specifications

### 11.1 Cooperative Switcher Widget (Dashboard)

```
┌─────────────────────────────────────────────────┐
│ Active Cooperative                               │
│ Switch between your cooperatives (2/3)            │
│                                                  │
│ [Cooperative Name ▼]  [Manage]  [Join Another]   │
└─────────────────────────────────────────────────┘
```

- Dropdown shows: Name + "(Primary)" if primary
- Manage → `/cooperative/my`
- Join Another → `/cooperative/browse` (only if canJoinMore)

### 11.2 Profile Completion Widget

```
┌─────────────────────────────────────────────────┐
│ Profile Completion                        75%    │
│ [████████████████░░░░░░░░░] 75%                   │
│ ☑ Country  ☑ State  ☐ LGA  ☐ Next of Kin        │
│ ☑ Bank     ☐ KYC    ☐ Profile Image             │
│ [Complete Profile]                               │
└─────────────────────────────────────────────────┘
```

### 11.3 My Cooperatives Screen

- AppBar: "My Cooperatives & Groups"
- FAB or header button: "Join Another" (if canJoinMore)
- Cards: Name, badges (Cooperative/Group, Primary, Active), details, actions
- Empty: "No Cooperatives or Groups" + Browse CTA

### 11.4 Browse Cooperatives Screen

- AppBar + "My Cooperatives" link
- Filter row: Search, Type, Country, State, LGA
- Limit: "X/3 cooperatives or groups"
- List: cooperative cards with Join button

---

## Appendix A: Backend File References

- Dashboard view: `Backend/core/resources/views/templates/basic/user/dashboard.blade.php`
- UserController: `Backend/core/app/Http/Controllers/User/UserController.php`
- CooperativeSwitchController: `Backend/core/app/Http/Controllers/User/CooperativeSwitchController.php`
- CooperativeSwitchService: `Backend/core/app/Services/CooperativeSwitchService.php`
- OnboardingProgressService: `Backend/core/app/Services/OnboardingProgressService.php`
- Cooperative API: `Backend/core/app/Http/Controllers/Api/CooperativeController.php`
- Contribution API (rotational): `Backend/core/app/Http/Controllers/Api/ContributionController.php`
- API docs: `Backend/API_DOCUMENTATION.md`
- Rotational migration: `Backend/ROTATIONAL_CONTRIBUTION_MIGRATION_GUIDE.md`

---

## Appendix B: Figma Node IDs (Existing)

- Dashboard: 2650-10139, 2657-10234, 2409-12027, 2657-11343
- Profile: 2409-9330, 2415-6872
- Contribution Plans: 2409-9733, 2409-9880

*No Figma nodes exist yet for Cooperative Switcher, My Cooperatives, Browse Cooperatives, or Rotational Contribution screens. These should be designed or follow the backend web layout for consistency.*

---

**End of Document**
