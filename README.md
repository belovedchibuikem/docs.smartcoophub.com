# SmartCoopHub Documentation

SmartCoopHub is a SaaS cooperative management platform. It connects three audiences through separate web portals (and a mobile app for members): cooperative members who save, borrow, and transact; cooperative administrators who configure plans, approve members, and run reports; and affiliates who refer new cooperatives and earn commissions on subscriptions.

## Choose your guide

**Are you a member?** Start with the [Member Area overview](./member/index.md). Members register, join a cooperative, complete profile and KYC, subscribe to plans, and use contributions, loans, deposits, withdrawals, and statements.

**Are you a cooperative administrator?** Start with the [Cooperative Area overview](./cooperative/index.md). Staff sign in at the cooperative portal, select their cooperative, manage members, approve membership requests, configure financial products, and run reports.

**Are you an affiliate?** Start with the [Affiliate Area overview](./affiliate/index.md). Affiliates register, complete verification, share referral links for cooperative registration, track referrals and commissions, and request payouts.

## Documentation portals

| Portal | Index | Primary URL prefix |
|--------|-------|-------------------|
| Member / User Area | [member/index.md](./member/index.md) | `/user/` (web), `/api/v1/` (mobile) |
| Cooperative Area | [cooperative/index.md](./cooperative/index.md) | `/cooperative/` |
| Affiliate Area | [affiliate/index.md](./affiliate/index.md) | `/affiliate/` |

## Mobile app

The Flutter mobile app uses the same backend as the member web area via `/api/v1/` endpoints. Features such as DPS, transfer initiation, and login history are web-only; see individual member pages for API parity notes.
