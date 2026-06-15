# Getting started

This guide takes you from creating an account to your first successful login on SmartCoopHub. The platform guides you through verification and profile steps before unlocking financial services.

**Live portal:** [https://apps.smartcoophub.com/user/login](https://apps.smartcoophub.com/user/login)  
**Mobile app:** SmartCoopHub on Google Play or the App Store — same account on both.

> **Note:** Your cooperative may enable or disable specific modules (loans, Esusu, transfers, and so on). If a menu item is missing, it is not activated for your cooperative yet.

## What you will accomplish

By the end of this guide you will:

1. Create a verified member account
2. Complete your profile with a photo
3. Understand what happens while membership is pending
4. Know how to reset your password if needed

Estimated time: **10–15 minutes** (plus cooperative approval wait if applicable).

## Before you start

- Registration must be enabled on your cooperative's SmartCoopHub site (contact your cooperative if you do not see a register link).
- A valid **email address** and **mobile number** you can access immediately.
- Optional: cooperative invite link or referral link from another member.

## Step 1 — Register as a member

<span class="docs-step-badge">1</span> Open the [live portal](https://apps.smartcoophub.com/user/login) and click **Register**.

<span class="docs-step-badge">2</span> Under **Register Under The Following Category**, choose one:

| Option | When to use |
|--------|-------------|
| **Cooperative** | You know which cooperative you belong to — select it under **Choose Cooperative** |
| **Group** | You belong to a registered group — select under **Choose Group** |
| **I don't belong to any** | Register first; join a cooperative later from the dashboard |

<span class="docs-step-badge">3</span> If you arrived via a referral link, **Referred by** is filled automatically — do not change it.

<span class="docs-step-badge">4</span> Complete all fields and click **Register**.

<figure class="docs-screenshot">
  <img src="/screenshots/member-register.png" alt="Member registration form with category and cooperative selector" />
  <figcaption>Figure 1 — Member registration form (category, cooperative, credentials).</figcaption>
</figure>

<figure class="docs-screenshot">
  <img src="/screenshots/member-login.png" alt="SmartCoopHub Member Sign In screen" />
  <figcaption>Figure 2 — Member Sign In for returning users.</figcaption>
</figure>

### Registration fields

| Field | Required | Notes |
|-------|----------|-------|
| Category | Yes | Cooperative, Group, or I don't belong to any |
| Cooperative | When category is Cooperative | Select your cooperative from the list |
| Group | When category is Group | Select your group from the list |
| Referred by | No | Filled automatically from a referral link |
| Username | Yes | At least 6 characters; lowercase letters, numbers, and underscore only |
| Email address | Yes | Must be unique on the platform |
| Country | Yes | Sets your mobile dial code |
| Mobile number | Yes | Digits only; must be unique with your dial code |
| Password | Yes | At least 6 characters; may require mixed case, numbers, and symbols |
| Confirm password | Yes | Must match your password |
| Policy agreement | When shown | Tick to accept site terms |
| Captcha | When shown | Enter the code shown on screen |

### Success

You are logged in automatically. The system sends you to **email verification**, **SMS verification**, or **profile completion** — whichever is still outstanding.

## Step 2 — Log in (returning users)

<span class="docs-step-badge">1</span> Open the [live portal](https://apps.smartcoophub.com/user/login).

<span class="docs-step-badge">2</span> In the username field, enter any ONE of:

- Your **username**
- Your **email address**
- Your **member ID** (account number)
- Your **IPPIS / staff number** (if your cooperative uses it)

<span class="docs-step-badge">3</span> Enter your **password**, optionally tick **Remember Me**, then click **Login**.

### Success

Verified users with a complete profile land on the **Dashboard**. Others are sent to verification or profile completion automatically.

<figure class="docs-screenshot">
  <img src="/screenshots/member-dashboard.png" alt="Member dashboard with balances, quick actions, and sidebar navigation" />
  <figcaption>Figure 3 — Member dashboard after successful login.</figcaption>
</figure>

## Step 3 — Verify your account

SmartCoopHub verifies your identity before unlocking services. Complete steps **in this order**:

### Email verification

Enter the **6-digit code** sent to your email.

*A 6 digit verification code sent to your email address*

### SMS verification

Enter the **6-digit code** sent to your mobile.

*A 6 digit verification code sent to your mobile number*

### Two-factor authentication (if enabled)

Enter the code from **Google Authenticator**.

*Take the code from your google authenticator app.*

Did not receive a code? Click **If you don't get any code, Try again** — a cooldown timer applies between resends.

```mermaid
flowchart TD
    A[Login] --> B{Email verified?}
    B -->|No| C[Enter email code]
    C --> B
    B -->|Yes| D{Mobile verified?}
    D -->|No| E[Enter SMS code]
    E --> D
    D -->|Yes| F{2FA enabled?}
    F -->|Yes| G[Enter authenticator code]
    G --> H[Next step]
    F -->|No| H[Profile completion]
```

## Step 4 — Complete your profile

<span class="docs-step-badge">1</span> When prompted, enter **First name** and **Last name**.

<span class="docs-step-badge">2</span> Upload a **profile photo** (JPG, JPEG, or PNG) — required.

<span class="docs-step-badge">3</span> Optionally add **IPPIS number**, **Address**, **State**, **Zip**, and **City**.

<span class="docs-step-badge">4</span> Submit the form.

### Success

Message: **Registration process completed successfully**

| What happens next | Action |
|-------------------|--------|
| Cooperative requires approval | See [Membership status](./cooperative-membership/membership-status.md) |
| Auto-approved | Proceed to [Subscriptions](./services/subscriptions.md), then dashboard services |

For ongoing profile updates after onboarding, see [Profile](./account/profile.md).

## Step 5 — Reset your password

<span class="docs-step-badge">1</span> On the login page, click **Forgot Password**.

<span class="docs-step-badge">2</span> Enter **Email or Username** and submit.

<span class="docs-step-badge">3</span> Enter the **verification code** from your email.

<span class="docs-step-badge">4</span> Set a new **Password** and **Confirm Password**.

Success message: **Password changed successfully**

## Troubleshooting

| Issue | Message | What to do |
|-------|---------|------------|
| Invalid username format | **Username can contain only small letters, numbers and underscore.** | Use only lowercase letters, numbers, and underscore |
| Username taken | **This username is already exist** | Pick a different username |
| Email taken | **This email is already exist** | Log in instead, or use another email |
| Mobile duplicate | **The mobile number already exists** | Use a different number or contact support |
| Wrong code | **Verification code didn't match!** | Re-enter or request a new code |
| Resend blocked | **Please try after {N} seconds** | Wait for the timer, then try again |
| Captcha failed | **Invalid captcha provided** | Complete the captcha again |
| Account banned | Ban screen | Contact your cooperative administrator |
| Platform help | — | [support@smartcoophub.com](mailto:support@smartcoophub.com) |

## What to do next

| Your status | Next guide |
|-------------|------------|
| Membership pending | [Membership status](./cooperative-membership/membership-status.md) |
| Active member, no subscription | [Subscriptions](./services/subscriptions.md) |
| Ready to save or borrow | [Contributions](./services/contributions.md) · [Loans](./services/loans.md) |
| Update personal details | [Profile](./account/profile.md) |
| Secure your account | [Security](./account/security.md) |

## Related pages

- [Member overview](./index.md)
- [Joining a cooperative](./cooperative-membership/joining.md)
