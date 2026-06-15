# Figma 27 Smart Lookup Screens – STEP 1 Analysis

**Source:** Framelink MCP `get_figma_data` (single-node fetches) + `figma_27_nodes_analysis_report.md`  
**Batch fetch:** Failed ("Cannot read properties of null") – single fetches verified for 2409-11162, 2409-22387, 2445-6635, 2409-11540.

---

## SHARED ACROSS ALL SCREENS

### Colors (Hex)
| Token        | Hex       | Usage                    |
|-------------|-----------|--------------------------|
| splashBackground | `#121212` | Main screen fill         |
| cardDark    | `#1A1A1A` | Cards, inputs, order summary |
| primaryYellow | `#F4B400` | Buttons, strokes, back btn |
| white       | `#FFFFFF` | Primary text, icons      |
| bodyMuted   | `#9EA2AD` | Labels, placeholders     |
| strokeGrey  | `#777777` | Input borders, dividers  |
| amountNegative | `#D32F2F` | Error hints               |
| cardGreen   | `#1DBF73` | Success, accent, pill    |
| walletCreateLockupFg | `#106B40` | Create lockup CTA, wallet |
| digitInputBg | `#333333` | Input bg                  |
| goldDark    | `#876300` | Active nav item stroke   |

### Typography
| Style  | Font           | Size | Weight | Usage              |
|--------|----------------|------|--------|--------------------|
| H-6    | Inter          | 20   | 500    | Screen titles      |
| H-7    | Inter          | 16   | 500    | Section headers    |
| H-5    | Inter          | 24   | 700    | Balance, amounts   |
| Body B-1 | Lato        | 14   | 400    | Body, labels       |
| Body B-2 | Lato        | 12   | 400    | Small labels       |
| Body B-3 | Lato        | 10   | 400    | Pill text          |
| Rules/Paragraph/S | Instrument Sans | 14 | 400 | Input placeholders |
| Rules/Label/S | Instrument Sans | 14 | 500 | Labels            |

### Spacing
| Token   | Value | Usage              |
|---------|-------|--------------------|
| xxl     | 24px  | Horizontal padding |
| lg      | 16px  | Button padding     |
| sm      | 8px   | Label–input gap     |
| radiusXxl | 24px | Inputs, buttons, cards |
| radiusSm | 8px  | Back button, small components |
| radiusFull | 9999px | Pills             |
| screenRadius | 50px | Frame              |

### Shared Components
- **Back button** – Yellow stroke, left arrow (ep:arrow-left)
- **Bottom nav** – Component 14 (Home, Loan, Wallet, Account)
- **Input field** – Size L, Label, Placeholder, 24px radius
- **Button** – Solid/Outline, Size S/L, Primary
- **Pill** – Brand 1 Fill, "Earn ₦X" labels
- **Grabber** – Bottom sheet handle
- **Order Summary card** – Plan, Total Payment, 24px radius

---

## UNIQUE PER SCREEN

### 2409-11162 (smart lookup 1)
- Back button, "Smart lockup" title
- Frame 2147223437: Lock cards (Lock ₦15,000, Fore 365 days, Earn ₦2,475 pill, arrow)
- Multiple lock cards (₦15k/365d, ₦50k/120d variants)
- "Recommended" heading
- Ongoing / Paid Back tabs
- Empty state: "You have not locked up any cash yet..."
- Padlock icon (streamline-flex:padlock-square-1)
- Balance card: ₦0.00, Available Balance, Create smart lockup, Withdraw
- Bottom nav

### 2409-11380, 2409-11468 (smart lookup 2, 3)
- Lock options, Create smart lockup CTA
- Similar lock card layout

### 2409-11863, 2409-11935 (smart lookup 4, 5)
- Multi-lock dashboards
- Recommendations, wallet card, Create smart lockup

### 2409-11540, 2869-14235, 2872-14331, 2873-14614, 2409-11657, 2875-14836 (dashboards 1–6)
- Wallet card, Create smart lockup, Transactions
- Bottom nav

### 2409-22387 (Create Smart Lock)
- Title: "Create Smazrtlock" (Figma typo → use "Create Smartlock")
- Inputs: Lockup Amount (₦1000.00), Lockup Duration (1-2 Month), Lockup Title (School fee)
- Date picker: Set Payback Date
- "Preview Lockup" button
- Description: "Smartlock helps you save intentionally..."

### 2409-9914, 2409-10110 (Lockup Review)
- Review card: Title, Amount, Interest, Date, Period, Wallet
- Toggle (off/on)
- "Create Lockup" disabled (9914) / enabled (10110)

### 2445-6635 (Payment 1)
- Name on Card, Card Number, CVV, Expiration Date
- Placeholders: Smartcoophub, ____ ____ ____ 0000, 000, 10/30
- Order Summary: Plan Smart Lock, ₦100,00
- Pay button

### 2591-10385, 10369, 10353, 10337 (Payment + errors)
- Same as 2445-6635 + error hints: Name, Card#, CVV, Exp
- Plan: Esusu lite, ₦1,000.00

### 2445-6651, 2504-8450, 8323, 8577 (Payment + PIN)
- Same + PIN bottom sheet (Grabber, digit inputs)

### 2445-6687, 6705 (Payment + loading)
- Same + loading overlay

### 2502-13771 (Payment + failure)
- Same + "Payment failed" modal

### 2504-8704 (Receipt)
- "Payment Successful!"
- Receipt: Transaction ID, Date, Type, Plan, Amount, Status
- Continue button
