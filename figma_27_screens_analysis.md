# STEP 1: Figma 27 Screens — Shared & Unique Analysis

## Frames Successfully Fetched
All 27 frames were read via Figma MCP (get_figma_data). None failed.

---

## SHARED ACROSS ALL SCREENS

### Colors (hex)
| Token | Hex | Usage |
|-------|-----|-------|
| splashBackground | #121212 | Screen background |
| cardDark | #1A1A1A | Cards, input fields |
| primaryYellow | #F4B400 | CTA buttons, accents |
| white | #FFFFFF | Primary text |
| bodyMuted | #9EA2AD | Labels, hints |
| strokeGrey | #777777 | Borders |
| cardGreen | #1DBF73 | Success pill, toggle on |
| digitInputBg | #333333 | Toggle off |
| receiptCardBg | #2C2C2C | Receipt card |
| successPillBg | rgba(29,191,115,0.2) | Success pill |
| contributionDetailsBg | rgba(0,68,129,0.2) | Lockup review card |
| walletSmartLockupBg | #ABF2D1 | Balance card |
| walletCreateLockupFg | #106B40 | Withdraw button, Create lockup |
| lockupRecommendationCardBg | #0D4D2B | Recommendation cards |

### Font Styles
- **H6 (20px, Inter 500)**: Screen titles
- **H7 (16px, Inter 500)**: Section headings, buttons
- **Body B-1 (14px, Lato 400)**: Primary content
- **Body B-2 (14px, Lato 400)**: Labels
- **Body B-3 (12px)**: Pills, small labels

### Spacing
- AppSpacing.xxl (24px): Section gaps, card padding
- AppSpacing.xl (20px): Row gaps
- AppSpacing.lg (16px): Element spacing
- AppSpacing.md (12px): Tight gaps
- AppSpacing.sm (8px): Minimal gaps

### Shared Components
- Back button (ep:arrow-left, #F4B400 stroke)
- Screen header (title centered)
- Input fields (label + dark bg, 24px radius)
- Primary CTA button (#F4B400, 24px radius)
- Order Summary card (#1A1A1A)
- Receipt card rows (label | value)
- Success pill (green bg + stroke)
- Ongoing/Paid Back tabs

---

## UNIQUE PER SCREEN

### 2409-11162 (smart lookup 1)
- Balance card at top with "Create smart lockup", ₦0.00 NGN, Available Balance, Withdraw
- Horizontal lock recommendation cards (Lock ₦15,000 / ₦50,000, Fore X days, Earn ₦X)
- "Recommended" heading
- Ongoing / Paid Back tabs
- Empty state: "You have not locked up any cash yet..." + padlock icon

### 2409-11380 (smart lookup 2)
- Balance card first
- Simpler layout; "Lock Savings" or similar CTA → 2409-22387

### 2409-11468 (smart lookup 3)
- Variant of 2409-11380

### 2409-11863, 2409-11935 (multi-lock dashboards)
- Same as 2409-11162 but with transactions list

### 2409-22387 (Create Smart Lock)
- Title: "Create Smartlock" (Figma typo; use "Create Smart Lock")
- Intro: "Smartlock helps you save intentionally..."
- Lockup Amount (₦1000.00) | Lockup Duration (1-2 Month) side by side
- Lockup Title (School fee)
- Date: "Set Payback Date" with arrow
- "Preview Lockup" CTA

### 2409-9914 (Lockup Review — toggle off)
- Review card: Title, Amount, Interest Rate, Payback Date, Lockup Period, Matures into SmartLock Wallet
- Toggle OFF (#333333)
- "Create Lockup" disabled (grey)

### 2409-10110 (Lockup Review — toggle on)
- Same card; Toggle ON (#1DBF73)
- "Create Lockup" enabled (#F4B400)

### 2445-6635 (Payment)
- Header "Payment"
- Order Summary: Plan Smart Lock, Total ₦100,00
- Name on Card, Card Number, CVV, Expiration Date
- "Pay" button

### 2445-6651
- Same as 2445-6635; Total ₦1,000.00

### 2445-6687, 2445-6705
- Same as 2445-6635; Loading overlay on Pay

### 2591-10385
- Expiration Date error: "Card expired"

### 2591-10369
- CVV error: "Incorrect code"

### 2591-10353
- Card Number error: "Incorrect card numer"

### 2591-10337
- Name error: "Wrong account name"

### 2504-8323, 2504-8450, 2504-8577
- Payment variants (PIN sheet or standard)

### 2502-13771
- Payment with failure modal overlay

### 2504-8704 (Receipt)
- "Transaction Successful" + check icon
- "Payment Successful!" + "You just successfully subscribed to the Smart lock plan..."
- Receipt: Transaction ID, Date, Type, Plan, Amount, Status (Successful)
- "Continue" → 2409-11540

### 2409-11540, 2869-14235, 2872-14331, 2873-14614, 2875-14836, 2409-11657
- Dashboard with transactions list
