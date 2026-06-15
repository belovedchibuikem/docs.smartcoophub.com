# STEP 1: 22 Target Contribution Frames – Figma MCP Analysis

All 22 frames fetched via Figma MCP (user-Framelink MCP for Figma).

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
| Digit input | `#333333` | digitInputBg |
| Placeholder | `#C8CAD1` | digitPlaceholder |
| Overlay | `rgba(18,18,18,0.8)` | transactionStatementOverlay |
| Toggle on | `#1DBF73` | cardGreen |
| Stroke | `#777777` | strokeGrey |

### Font styles
| Style | Font | Weight | Size | AppTextStyles |
|-------|------|--------|------|---------------|
| H-6 | Inter | 500 | 20 | h6 |
| H-7 | Inter | 500 | 16 | h7 |
| Body B-1 | Lato | 400 | 14 | bodyB1 |
| Card title | Lato | 500 | 14 | transactionCardTitle |

### Spacing / layout
- Frame: 402×887, borderRadius 50px
- Back button: 8px padding, yellow stroke
- Card radius: 24px, input radius: 12px
- Horizontal padding: 24px (xxl)

### Shared components
- Back button (ep:arrow-left, yellow stroke)
- Primary filled button (yellow, 24px radius, 16px padding)
- Digit input (80×60, #333, 12px radius, Elevation/S shadow)

---

## UNIQUE per screen type

### Type A: Create PIN / Change PIN (6 screens)
**Nodes:** 2705-11498, 2705-11478, 2705-11538, 2705-11578, 2705-11518, 2705-11558

- Title: "Change your PIN" (H-7)
- Subtitle: "You will use this 4-digit PIN to access your accountz" (Body B-1)
- Button: "create 4 Digit PIN" (primary, 354×56)
- 16 digit inputs (4×4 grid): 0,0,0,0 / 1,2,3 / 4,5,6 / 7,8,9 / 0
- Close button (Ghost, close icon)
- **Reuse:** CreatePinScreenContent with title/subtitle/button overrides

### Type B: Security (3 screens)
**Nodes:** 2705-11450, 2705-12370, 2705-12064

- 2705-11450: Back, "Security" (H-6 centered), card: Change password, Show the balance (toggle on), Change PIN, Change transaction PIN
- 2705-12370, 2705-12064: Change password form
- **New:** SecurityScreenContent (or reuse Account menu pattern)

### Type C: Withdrawal Bank (6 screens)
**Nodes:** 2705-12476, 2705-12337, 2705-12077, 2705-12353, 2705-12497, 2705-12520, 2705-12327

- 2705-12476: Form + "Verifying account details", Continue disabled (opacity 0.5)
- 2705-12337: "What's your bank?" Select Bank field → overlay + choose bank sheet (Search Bank, bank list)
- Others: variants of form/sheet
- **Reuse:** WithdrawalBankScreenContent

### Type D: Card payment / Link card (5 screens)
**Nodes:** 2705-12091, 2705-12296, 2705-12305, 2705-12316, 2705-12101

- "Card payment method" or "Securely link card"
- **New:** LinkCardScreenContent or extend PaymentMethodScreenContent

### Type E: Congratulations (1 screen)
**Nodes:** 2705-12550

- Success after adding withdrawal bank
- **Reuse:** WithdrawalSuccessScreenContent or similar
