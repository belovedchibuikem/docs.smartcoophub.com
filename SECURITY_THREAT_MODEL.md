# Security Threat Model — SmartCoopHub Cooperative Finance

**Last updated:** 2026-06-03  
**Scope:** NAV, share ledger, member finance read APIs, announcements, audit trail

## Assets

| Asset | Sensitivity | Storage |
|-------|-------------|---------|
| Member share holdings & transactions | High | `member_share_holdings`, `share_transactions` |
| NAV assets/liabilities | High | `nav_assets`, `nav_liabilities`, `nav_snapshots` |
| Dividend declarations | High | `dividend_declarations`, `member_dividends` |
| Cooperative income/expense | Medium | `incomes`, `expenses` |
| Announcements (public) | Low–Medium | `whats_new` |
| Audit logs | Medium | `audit_logs` |
| Auth tokens (mobile) | Critical | `personal_access_tokens`, `device_tokens` |

## Trust boundaries

1. **Public (unauthenticated)** — landing pages, `GET /api/v1/public/announcements` (rate-limited 60/min)
2. **Member (Sanctum)** — finance read, NAV, share holdings, dividends
3. **Cooperative staff** — CRUD on NAV, shares, finance, announcements, About CMS
4. **Platform admin** — global settings, platform home mode

## Threats & mitigations

| Threat | Mitigation | Status |
|--------|------------|--------|
| IDOR on member finance API | `MemberDividendScopeService` resolves active cooperative; queries scoped by `cooperative_id` | Implemented S1 |
| Unauthenticated announcement scraping | `throttle:60,1` on public announcement routes | Implemented S3 |
| Staff action repudiation | `audit_logs` with actor, IP, old/new values | Implemented S2 |
| Push token hijacking | Token bound to authenticated user on `POST get/device/token` | Existing |
| Cross-cooperative data leak | All member APIs filter by active cooperative pivot | Existing + S1 |
| Privilege escalation (staff) | RBAC permissions `staff.nav.*`, `staff.share.*`, `staff.dividend.declare`, `staff.audit.view` | Partial — seed permissions in production |

## Encryption assessment (AD-08)

**Decision:** Column-level encryption on financial amounts is **deferred**.

- Amounts are already protected by auth + cooperative scoping.
- Full-disk encryption and TLS in transit are assumed at infrastructure layer.
- Revisit if regulatory requirement (e.g. NDPR audit) mandates field-level encryption on `amount` columns.

## Pen-test checklist (member finance read)

- [ ] Member A cannot read Member B holdings via API ID tampering
- [ ] Member cannot POST to finance endpoints (read-only enforced)
- [ ] Public announcements exclude non-`is_public` or archived items
- [ ] Staff without role cannot access NAV/share routes (403)
- [ ] Audit log entries created on expense create and dividend declare

## Recommended production hardening

1. Seed RBAC permissions for all Sprint 1–2 modules
2. Run `php artisan shares:migrate-legacy` after backup
3. Enable FCM server key only via admin push settings (never commit keys)
4. Set `platform_home_mode` in Admin → General Setting after CMS content is ready
