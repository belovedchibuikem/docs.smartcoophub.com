# Cooperative Profile and Settings

Configure cooperative identity, system behavior, landing page, branding, and member KYC forms.

## Before you start

- Staff with settings permissions (managers have full access).

## General settings

1. Open **Settings** → **General**.
2. Update cooperative details and click **Save**.

<figure class="docs-screenshot">
  <img src="/screenshots/cooperative-general-setting.png" alt="General cooperative settings form" />
  <figcaption>General settings: name, currency, member ID format, accounting date.</figcaption>
</figure>

| Field label | Description |
|-------------|-------------|
| **Member ID Prefix** | Prefix for generated member IDs |
| **Member ID Length** | Length of member account numbers |
| **Cooperative Name** | Display name shown to members |
| **Currency** | Currency name |
| **Currency Symbol** | Symbol shown in amounts |
| **Max. Loan Collectable** | Platform loan exposure limit |
| **Accounting Date** | Fiscal or accounting reference date |
| **Shop Url** | Optional external shop link |

## Logo and icon

Open **Settings** → **Logo & Icon** to upload your cooperative logo and favicon shown on the member portal and landing page.

<figure class="docs-screenshot">
  <img src="/screenshots/cooperative-logo-setting.png" alt="Logo and favicon upload settings" />
  <figcaption>Cooperative logo and favicon upload.</figcaption>
</figure>

## System configuration

Open **Settings** → **System Config** to enable or disable modules (loans, contributions, transfers, DPS, FDR, reports, and others) for your cooperative.

## Landing page

1. Open **Landing Page** from the sidebar.
2. Configure your public marketing page:

| Field label | Description |
|-------------|-------------|
| **Landing page slug** | Public URL segment |
| **Template** | Modern, Classic, Minimal, or Corporate |
| **Custom domain (optional)** | e.g. `www.yourcoop.org` |

3. Save — **Landing page settings updated successfully**
4. After DNS setup, verify the domain — **Your custom domain is now active.**
5. To remove a custom domain — **Custom domain removed. Your default SmartCoopHub landing URL is active again.**

<figure class="docs-screenshot">
  <img src="/screenshots/cooperative-landing-page.png" alt="Landing page settings with slug template and custom domain" />
  <figcaption>Public landing page and custom domain configuration.</figcaption>
</figure>

Domain errors you may see:

- **Enter a valid domain name (e.g. www.yourcoop.org).**
- **That domain is reserved and cannot be used.**
- **Save a custom domain first, then verify DNS.**

For registration link and setup checklist, see [Onboarding](../onboarding.md) and [Dashboard](../dashboard.md).

## KYC form builder

Open **Settings** → **KYC Setting** to customize the fields members must submit for verification. Success message: **KYC data updated successfully**

<figure class="docs-screenshot">
  <img src="/screenshots/cooperative-kyc-setting.png" alt="KYC form field builder" />
  <figcaption>Customize KYC fields members must submit.</figcaption>
</figure>

Review submissions under [Suspending members — KYC approval](../member-management/suspending-members.md#kyc-approval).

## Referral settings

Open **Settings** → **Referral** to configure member-to-member referral commissions. Success message: **Referral setting updated successfully**

## Related pages

- [Integrations](./integrations.md)
- [Staff management](./staff-management.md)
- [Onboarding](../onboarding.md)
