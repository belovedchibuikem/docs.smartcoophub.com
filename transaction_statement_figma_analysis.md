# STEP 1: Transaction Statement / Account – Figma Frame Analysis

All 5 frames fetched successfully via Figma MCP.

---

## SHARED across all screens

### Colors (hex)
| Token | Hex | Usage |
|-------|-----|-------|
| Background | `#121212` | splashBackground (exists) |
| Card dark | `#1A1A1A` | cardDark (exists) |
| White | `#FFFFFF` | Text, icons |
| Muted | `#9EA2AD` | bodyMuted (exists) |
| Primary yellow | `#F4B400` | primaryYellow (exists) |
| Link blue | `#006CCD` | seeMoreBlue (exists) |
| Overlay | `rgba(18,18,18,0.8)` | Bottom sheet backdrop |
| Grabber | `#333333` | digitInputBg (exists) |
| Sign out red | `#D32F2F` | amountNegative (exists) |
| Toggle on | `#1DBF73` | cardGreen (exists) |
| Accent pill | `#FFE8A6` | accentYellow (exists) |

### Font styles
| Style | Font | Weight | Size | Line height |
|-------|------|--------|------|-------------|
| H-6 | Inter | 500 | 20 | 1.5 |
| H-7 | Inter | 500 | 16 | 1.5 |
| Body B-1 | Lato | 400 | 14 | 1.5 |
| Body B-2 | Lato | 400 | 12 | 1.5 |
| Body B-3 | Lato | 400 | 10 | 1.5 |
| Card title | Lato | 500 | 14 | 1.5 |

### Spacing
- Horizontal padding: 24px (xxl)
- Card padding: 10px 15px
- Button padding: 16px
- Gap 8px, 11px, 35px
- Border radius: 24px (cards, buttons), 50px (frame), 8px (icon buttons)

### Shared components
- Back button (yellow stroke, 8px padding)
- Centered header title
- Card tile (title + subtitle + right arrow)
- Primary filled button (yellow, 24px radius)
- Bottom sheet: grabber, title, close button, list rows
- ep:arrow-left (chevron right icon)

---

## UNIQUE per screen

### Screen A (2703-11420) – Transaction statement 1
- **Layout**: Base Request Statement
- Back button, "Transaction Statements" header (centered)
- "Request Statement" subtitle
- Body: "We will send a PDF of your statement to your registered email address."
- One card: "Transaction Statements" / "Download & view account statements" + arrow
- Primary button: "Request Statement"
- Footer: "Once your request is sent, we'll send your statement to smar***@**.com" (blue link)
- **No** duration sheet

### Screen B (2703-11433) – Transaction statement 2
- **Same as A** plus:
- Backdrop overlay (rgba 0.8)
- Duration list bottom sheet (y: 938, h: 435) with:
  - Grabber bar
  - "Select duration"
  - Close (X) button
  - Options: Last month, Last 2 month, Last 3 month, Last 4 month, Last 5 month, Last 6 month, Custom duration
  - First option (Last month) has checkmark/vector visible; others opacity 0
  - backdropFilter: blur(100px)

### Screen C (2703-11320) – Account
- **Completely different**: Profile/Account settings
- Card frame with gradient (yellow fade top)
- Avatar (78x78, circular)
- "David Mayowa" pill (accent yellow bg)
- Two card sections:
  - Section 1: Transaction Statements, Cards, Security, Notification (with toggle), subscription, Get help, Legal, Withdrawal Bank
  - Section 2 "Other": Shear our app, Shop Now, Rate our app, Withdraw membership
- "Sign out" outline button (red border/text)
- Back button (left)
- **No** "Transaction Statements" header

### Screen D (2703-11448) – Transaction statement 4
- **Same as B** (Request Statement + duration sheet)
- Sheet at y: 938 (bottom)
- Identical to Screen B

### Screen E (2703-11463) – Transaction statement 3
- **Same as B** but:
- Duration sheet at y: 454 (mid-screen)
- Same content and styling

---

## Summary
- Screens A, B, D, E: Transaction Statement / Request Statement flow
- Screen C: Account settings (entry point to Transaction Statements)
- B, D, E differ only by sheet vertical position (3 = mid, 2 & 4 = bottom); content identical
