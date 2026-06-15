# Documentation Screenshots

Live screenshots are stored in `docs/public/screenshots/` and embedded in VitePress pages with `<figure class="docs-screenshot">`.

## Capture all portals

From the `docs/` directory:

```powershell
$env:DOCS_BASE_URL = "https://apps.smartcoophub.com"
$env:DOCS_MEMBER_USER = "your-member@email.com"
$env:DOCS_MEMBER_PASS = "your-member-password"
$env:DOCS_COOP_USER = "coop-admin@email.com"
$env:DOCS_COOP_PASS = "coop-password"
$env:DOCS_AFFILIATE_USER = "affiliate-username"
$env:DOCS_AFFILIATE_PASS = "affiliate-password"
npm run capture-screenshots
```

**Never commit credentials.** Pass them only via environment variables in your shell session.

## Member-only recapture (40+ screens)

```powershell
$env:DOCS_MEMBER_USER = "member@email.com"
$env:DOCS_MEMBER_PASS = "member-password"
npm run capture-member
```

## Output files — Member

| File | Page |
|------|------|
| `member-login.png` | Getting started |
| `member-register.png` | Getting started |
| `member-dashboard.png` | Index, getting started |
| `member-subscription.png` | Subscriptions |
| `member-subscriptions-purchased.png` | Subscriptions |
| `member-contribution-plans.png` | Contributions |
| `member-contribution-list.png` | Contributions |
| `member-contribution-general.png` | Contributions |
| `member-loan-plans.png` | Loans |
| `member-loan-list.png` | Loans |
| `member-fdr-plans.png` | FDR |
| `member-fdr-list.png` | FDR |
| `member-dps-plans.png` | DPS |
| `member-dps-list.png` | DPS |
| `member-esusu-plans.png` | Esusu |
| `member-esusu-list.png` | Esusu |
| `member-target-plans.png` | Smart Target |
| `member-target-list.png` | Smart Target |
| `member-deposit.png` | Making a payment |
| `member-deposit-history.png` | Overview, making a payment |
| `member-withdraw.png` | Withdrawals |
| `member-withdraw-history.png` | Withdrawals |
| `member-transfer-all.png` | Transfers |
| `member-transfer-own-bank.png` | Transfers |
| `member-transactions.png` | Transaction history, overview |
| `member-statement.png` | Account statements |
| `member-dividend.png` | Dividends |
| `member-nav.png` | Shares and NAV |
| `member-share-holdings.png` | Shares and NAV |
| `member-finance.png` | Shares and NAV |
| `member-cooperative-summary.png` | Shares and NAV, statements |
| `member-profile.png` | Profile |
| `member-change-password.png` | Security |
| `member-kyc-form.png` | KYC and verification |
| `member-twofactor.png` | KYC, security |
| `member-cooperative-browse.png` | Joining |
| `member-cooperative-my.png` | Joining |
| `member-notifications.png` | Notifications |
| `member-whats-new.png` | Notifications |
| `member-referrals.png` | Referrals |
| `member-login-history.png` | Security |

## Affiliate-only recapture (30+ screens)

```powershell
$env:DOCS_COOP_USER = "coop-admin@email.com"
$env:DOCS_COOP_PASS = "coop-password"
npm run capture-cooperative
```

## Affiliate-only recapture (30+ screens)

```powershell
$env:DOCS_AFFILIATE_USER = "affiliate-username"
$env:DOCS_AFFILIATE_PASS = "affiliate-password"
npm run capture-affiliate
```

## Output files — Affiliate

| File | Page |
|------|------|
| `affiliate-login.png` | Getting started |
| `affiliate-register.png` | Getting started |
| `affiliate-dashboard.png` | Index, dashboard, getting started |
| `affiliate-verification.png` | Profile |
| `affiliate-profile-setting.png` | Profile |
| `affiliate-change-password.png` | Security |
| `affiliate-referral-link.png` | Generating links |
| `affiliate-marketing-materials.png` | Sharing links |
| `affiliate-resources-banners.png` | Sharing links |
| `affiliate-resources-documents.png` | Sharing links |
| `affiliate-referrals.png` | Tracking, onboarding pipeline |
| `affiliate-onboarding.png` | Onboarding pipeline |
| `affiliate-onboarding-create.png` | Onboarding pipeline |
| `affiliate-cooperatives.png` | Onboarding pipeline |
| `affiliate-commissions.png` | Commission overview, history |
| `affiliate-commissions-projected.png` | Commission history, renewals |
| `affiliate-renewals.png` | Renewals |
| `affiliate-renewals-calendar.png` | Renewals |
| `affiliate-withdrawal.png` | Requesting a payout |
| `affiliate-withdrawal-history.png` | Payout history |
| `affiliate-withdraw-legacy.png` | Payout history |
| `affiliate-reports.png` | Reports |
| `affiliate-reports-monthly.png` | Reports |
| `affiliate-reports-referral.png` | Reports |
| `affiliate-reports-renewal.png` | Reports |
| `affiliate-notifications.png` | Notifications |
| `affiliate-notifications-settings.png` | Notifications |
| `affiliate-transactions.png` | Transactions and history |
| `affiliate-login-history.png` | Security, transactions |

Known production 500s (documented in guides): `affiliate-twofactor`, `affiliate-resources` (index), `affiliate-deposit-history`.

## Output files — Cooperative (selection)

| File | Page |
|------|------|
| `cooperative-login.png` | Onboarding |
| `cooperative-dashboard.png` | Dashboard, index |
| `cooperative-membership-requests.png` | Approving applications |
| `cooperative-members-all.png` | Viewing members |
| `cooperative-members-kyc-pending.png` | Suspending members, viewing members |
| `cooperative-members-import.png` | Imports and migration |
| `cooperative-loans-*.png` | Loans (pending, running, all, due) |
| `cooperative-contributions-all.png` | Contributions |
| `cooperative-contribution-pools.png` | Contributions — pools |
| `cooperative-*-plans.png` | Product plans |
| `cooperative-deposits-*.png` | Deposits and withdrawals |
| `cooperative-withdraw-*.png` | Deposits and withdrawals, integrations |
| `cooperative-gateway-*.png` | Integrations |
| `cooperative-transfers-pending.png` | Transfers |
| `cooperative-dividends.png` | Dividends |
| `cooperative-dividend-declarations.png` | Dividends |
| `cooperative-nav.png` | NAV and shares |
| `cooperative-share-holdings.png` | NAV and shares |
| `cooperative-report-*.png` | Reports |
| `cooperative-roles.png` | Roles and permissions |
| `cooperative-staff.png` | Staff management |
| `cooperative-landing-page.png` | Cooperative profile, onboarding |
| `cooperative-general-setting.png` | Cooperative profile |
| `cooperative-logo-setting.png` | Cooperative profile |
| `cooperative-kyc-setting.png` | Cooperative profile, suspending members |
| `cooperative-imports.png` | Imports and migration |
| `cooperative-migration-dashboard.png` | Imports and migration |
| `cooperative-announcements.png` | Announcements |
| `cooperative-dps-all.png` | DPS and FDR |
| `cooperative-fdr-index.png` | DPS and FDR |
| `cooperative-notifications.png` | Announcements |
| `cooperative-wire-transfer.png` | Integrations, transfers |
| `cooperative-audit-log.png` | Staff management |

## Requirements

- Google Chrome installed (Playwright uses `channel: 'chrome'`)
- Node.js 18+
- `npm install` in `docs/`
