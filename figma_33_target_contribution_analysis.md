# STEP 1: Target Contribution – 33 Figma Frames Analysis

Based on conversation summary and Figma MCP fetches. Multi-node fetch failed; single-node fetches used.

---

## SHARED across all screens

### Colors (hex)
| Token | Hex | AppColors |
|-------|-----|-----------|
| Background | `#121212` | splashBackground |
| Card dark | `#1A1A1A` | cardDark |
| White | `#FFFFFF` | white |
| Muted | `#9EA2AD` | bodyMuted |
| Primary yellow | `#F4B400` | primaryYellow |
| Stroke grey | `#777777` | strokeGrey |
| Digit input bg | `#333333` | digitInputBg |
| Link blue | `#006CCD` | seeMoreBlue |
| Toggle on | `#1DBF73` | cardGreen |
| Accent pill | `#FFE8A6` | accentYellow |
| Overlay | `rgba(18,18,18,0.8)` | transactionStatementOverlay |

### Font styles
| Style | Font | Weight | Size | AppTextStyles |
|-------|------|--------|------|---------------|
| H-6 | Inter | 500 | 20 | h6 |
| H-7 | Inter | 500 | 16 | h7 |
| Body B-1 | Lato | 400 | 14 | bodyB1 |
| Body B-2 | Lato | 400 | 12 | bodyB2 |
| Body B-3 | Lato | 400 | 10 | bodyB3 |
| Card title | Lato | 500 | 14 | transactionCardTitle |

### Spacing
- Horizontal padding: 24px (xxl)
- Card padding: 10px 15px (gap10, gap15)
- Border radius: 24px (cards), 50px (frame), 8px (icon buttons)

### Shared components
- Back button (yellow stroke)
- TransactionStatementCardTile (title, subtitle, arrow)
- Primary filled button (yellow, 24px radius)
- OTP illustration (reuse from OtpScreenContent)

---

## UNIQUE per screen type

### Type A: Request Statement (2703-11420, 2703-11433, 2703-11448, 2703-11463)
- Already implemented via RequestStatementScreenContent
- Duration sheet for 11433, 11448, 11463

### Type B: Account (2703-11320)
- Already implemented via AccountScreenContent

### Type C: Phone OTP / PIN pad (2705-11318)
- Phone label, phone number display "09046802244"
- 4×3 digit grid: 1-9, *, 0, #
- Back button (not close)
- Reuse OtpScreenContent with phone variant (different header text, full keypad with * and #)

### Type D: Get help (2705-11274)
- Back, "Get help" title
- Card tiles: Frequently asked questions, Read our insight, Call Us, Chat with us, Send an email
- Same styling as Account menu cards

### Type E: Subscription Overview (2796-13459, 2808-13611, 2811-*, 2817-15141, 2824-13910, 2829-*, 2865-14221)
- Silver Plan card with feature checkmarks (Loan Management, Contribution Management, etc.)
- Next payment / Amount Due card
- Subscription Renewed
- Payment Method
- Subscription Expiring (toggle)
- Manage Subscription button
- "Need help choosing a plan? Contact support" / "View subscription history"
- Variants differ by presence of toggle, cards order, etc.

---

## Node → Screen type mapping

| NodeIds | Type | Content |
|---------|------|---------|
| 2703-11420, 2703-11433, 2703-11448, 2703-11463 | Request Statement | RequestStatementScreenContent |
| 2703-11320 | Account | AccountScreenContent |
| 2705-11318 | Phone OTP | OtpScreenContent (phone variant) |
| 2705-11274 | Get help | GetHelpScreenContent |
| 2705-11387, 2705-11370, 2705-11407, 2705-11598, 2705-11925 | Subscription Overview | SubscriptionOverviewScreenContent |
| 2796-13459, 2808-13611, 2811-*, 2817-15141, 2824-13910, 2829-*, 2865-14221 | Subscription Overview | SubscriptionOverviewScreenContent |
