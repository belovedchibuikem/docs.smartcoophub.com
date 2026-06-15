# STEP 1: 25 Figma Screens — Shared vs Unique

## SHARED (across all screens)

### Colors (hex)
- Background: `#121212`
- Surface/Card: `#1A1A1A`
- Primary (yellow): `#F4B400`
- Accent (green): `#1DBF73`
- Text primary: `#FFFFFF`
- Text muted: `#9EA2AD`
- Border/stroke: `#777777`
- Negative amount: `#D32F2F`
- Digit input bg: `#333333`

### Typography
- H-6: Inter 500, 20px, 1.5em
- H-7: Inter 500, 16px, 1.5em
- Body B-1: Lato 400, 14px, 1.5em
- Body B-2: Lato 400, 12px, 1.5em
- Body B-3: Lato 400, 10px, 1.5em
- Rules/Label/S: Instrument Sans 500, 14px, 1.22em
- Rules/Paragraph/S: Instrument Sans 400, 14px, 1.22em

### Spacing
- Horizontal padding: 24px
- Input gap: 8px
- Card border radius: 24px
- Button border radius: 24px
- Back button: 8px padding, 8px gap

### Shared components
- Back button (yellow stroke outline, arrow-left)
- Screen header (back + centered title)
- Order summary card (Plan, Total Payment rows, border)
- Payment input fields (label + bordered input, 24px radius)
- Pay button (primary yellow, H-7)
- Transaction row (icon + title/date + amount, green/red)
- Digit input (4 boxes + numeric keypad)
- Bottom sheet (Grabber, blur overlay)

---

## UNIQUE per screen

| Node | Screen name | Unique layers |
|------|-------------|---------------|
| 2571-8755 | Payment | Full card form; Order Summary Plan "Esusu lite" ₦1,000 |
| 2571-10535 | Payment | Same + PIN bottom sheet on Pay |
| 2571-9778 | Payment | Same + PIN bottom sheet |
| 2571-9266 | Payment | Variant (plan/amount may differ) |
| 2571-9393 | Payment | Variant |
| 2571-10018 | Payment | Variant |
| 2571-10971 | Payment | Variant |
| 2571-9520 | Payment | Variant |
| 2571-8771 | Payment | Variant |
| 2571-9647 | Payment | Variant |
| 2571-10823 | Payment | Variant |
| 2571-10749 | Payment | Variant |
| 2571-10147 | Payment | Variant |
| 2571-10674 | Payment | Variant |
| 2571-8781 | Payment method | Select method list |
| 2571-8807 | Payment method | Select method list |
| 2571-8933 | Payment method | Select method list |
| 2571-9909 | Payment | Variant |
| 2571-8891 | Payment | Variant |
| 2571-8849 | Payment | Variant |
| 2571-8975 | Payment | Variant |
| 2571-10316 | Payment | Variant |
| 2842-14610 | Smart Esusu History | Transaction list only (Withdraw -150k, Esusu lite +5k) |
| 2409-10383 | Smart Esusu | Balance card + Total balance (MISSING: proper amount display) |
| 2860-14247 | Smart Esusu 2 | Same as 2409-10383 |

---

## Missing component (2409-10383, 2860-14247)

Figma uses logo placeholders for the balance amount. **Implement**: masked amount display (e.g. ₦•••••••) with eye toggle, matching wallet/balance card patterns.

---

## STEP 5: SELF-REVIEW

| Screen | Layers | Hardcoded | Hierarchy | Shadows/radii | Shared components |
|--------|--------|-----------|-----------|---------------|-------------------|
| Payment (2571-8755, etc.) | yes | no | yes | yes | yes |
| Payment + PIN (2571-10535, 9778) | yes | no | yes | yes | yes |
| Payment Method (2571-8781, 8807, 8933) | yes | no | yes | yes | yes |
| Smart Esusu History (2842-14610) | yes | no | yes | yes | yes |
| Smart Esusu (2409-10383, 2860-14247) | yes | no | yes | yes | yes |
