# STEP 1: Target Contribution – 13 Figma Frames Analysis

**Note:** Figma MCP (`get_figma_data`) is not available. Analysis based on:
- `figma_design_specs_208.json` design tokens
- `docs/figma_33_target_contribution_analysis.md`
- Existing `TransactionStatementScreenContent` implementation
- `design_208_config` prefix mapping (2705 → transaction_statement)

---

## 13 Node IDs

2705-12117, 2705-12165, 2705-12198, 2705-12234, 2705-12264, 2705-14681,
2705-12804, 2705-12825, 2705-12847, 2705-14802, 2705-12889, 2705-12931, 2705-12973

---

## SHARED across all 13 screens

### Colors (hex) – from figma_design_specs_208
| Token | Hex | AppColors |
|-------|-----|-----------|
| Background | `#121212` | splashBackground |
| Card dark | `#1A1A1A` | cardDark |
| White | `#FFFFFF` | white |
| Muted | `#9EA2AD` | bodyMuted |
| Primary yellow | `#F4B400` | primaryYellow |
| Digit input | `#333333` | digitInputBg |
| Stroke | `#777777` | strokeGrey |
| Link | `#006CCD` | seeMoreBlue |

### Font styles
| Style | Font | Weight | Size | AppTextStyles |
|-------|------|--------|------|---------------|
| H-6 | Inter | 500 | 20 | h6 |
| H-7 | Inter | 500 | 16 | h7 |
| Body B-1 | Lato | 400 | 14 | bodyB1 |
| Body B-2 | Lato | 400 | 12 | bodyB2 |
| Body B-3 | Lato | 400 | 10 | bodyB3 |

### Spacing
- Horizontal padding: 24px (xxl)
- Card padding: gap10, gap15
- Border radius: 24px (cards), AppDimensions.transactionStatementCardRadius

### Shared components
- Back button (yellow stroke)
- Title (H-6, on header)
- Date chips (Start Date, End Date)
- Export button (primary yellow)
- Transaction list card (TransactionStatementCardTile pattern)

---

## UNIQUE per screen

Without Figma MCP data, each screen is treated as a Transaction Statement variant:
- **Shared layout:** Title → Date filter row → Export button → Transaction list
- **Per-screen variance:** Date range values and transaction list items (driven by nodeId for future data binding)

All 13 use the same `TransactionStatementScreenContent` with:
- `showDateFilter: true`
- `showExportButton: true`
- `title: 'Transaction Statements'` (or Target Contribution per node if Figma specifies)
