# STEP 1: Target Contribution Legal – 3 Figma Frames Analysis

All 3 frames read successfully via Figma MCP (get_figma_data).

---

## SHARED across all screens

### Colors (hex)
| Token | Hex | AppColors |
|-------|-----|-----------|
| Background | `#121212` | splashBackground |
| Card dark | `#1A1A1A` | cardDark |
| White (text) | `#FFFFFF` | white |
| Primary yellow | `#F4B400` | primaryYellow |
| Body muted | `#9EA2AD` | bodyMuted |
| Button stroke (back) | `#F4B400` | primaryYellow |
| Top button fill | `#F4B400` | primaryYellow |
| Top button stroke | `#FF5C02` | primaryOrange (add) |

### Font styles
| Style | Font | Weight | Size | AppTextStyles |
|-------|------|--------|------|---------------|
| H-6 | Inter | 500 | 20 | h6 |
| H-7 | Inter | 500 | 16 | h7 |
| Body B-1 | Lato | 400 | 14 | bodyB1 |
| Card title | Lato | 500 | 14 | transactionCardTitle |
| Clause heading | Lato | 700 | 20 | legalClauseHeading (add) |

### Spacing
- Horizontal padding: 24px (xxl)
- Card padding: 14px horizontal, 10px vertical (gap14, gap10)
- Tile icon-text gap: 11px (gap10)
- Card-tile gap: 35px
- Clause section gap: 30px (add)
- Clause title-body gap: 9px (gap9)
- Button padding: 8px
- Back button position: x:28, y:64

### Border radius
- Frame: 50px
- Cards: 24px (transactionStatementCardRadius)
- Back button: 8px (radiusSm)
- Primary button: 24px

### Shared components
- Back button (yellow stroke 1px, 8px padding, ep:arrow-left icon)
- TransactionStatementCardTile / Legal card tile (icon 24×24, title, chevron 20×20)
- Primary filled button (yellow, 24px radius)

---

## UNIQUE per screen

### Screen A (2705-11407) – Legal index
- **Title:** "Legal" (H-6, centered)
- **Card 1** (354×106): 2 tile rows
  - Privacy policy (iconoir:privacy-policy)
  - Terms & conditions (material-symbols:list-alt-check-outline-rounded)
- **Card 2** (354×144): Section "Cooparetive agreements & disclosures" (H-7) + 3 tile rows
  - Customer account agreement (icon-park-outline:agreement)
  - Privacy policy
  - Terms & conditions

### Screen B (2705-11925) – Terms & Conditions
- **Title:** "Terms & Conditions" (H-6, left-aligned, x:25)
- **Intro text** (Body B-1, bodyMuted): "Welcome to SmartCoopHub! Before you continue, please take a moment to read our Terms and Conditions..."
- **Illustration:** accept-terms/rafiki (224×166) – use existing SVG e.g. subscriber_pana
- **Body:** Scrollable column, gap 30px, 3 clause sections:
  - Clause 1 + Lorem ipsum
  - 2. Clause 2 + Lorem ipsum
  - 3. Clause 3 + Lorem ipsum
- **Button:** "Top" with right arrow icon (yellow fill, orange stroke)

### Screen C (2705-11598) – Privacy policy
- Same structure as Screen B
- **Title:** "Privacy policy"
- **Intro:** Same welcome pattern for Privacy Policy
- Same clause structure, illustration, Top button

---

## Node → Screen mapping

| NodeId | Type | Content |
|--------|------|---------|
| 2705-11407 | Legal index | LegalIndexScreenContent (Target Contribution flow) |
| 2705-11925 | Terms content | TermsContentScreenContent |
| 2705-11598 | Privacy content | PrivacyContentScreenContent |
