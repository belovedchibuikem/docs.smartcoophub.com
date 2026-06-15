# Target Contribution & 33 Frames – Prototype Wiring Self-Review

## Summary

Wired prototype connections and navigation for the 33 Figma frames (Transaction Statement / Target Contribution flow). Existing components were reused; no new screens were implemented.

## Changes Made

### 1. Dashboard Shell (`dashboard_shell.dart`)
- Added all 33 node IDs to `_dashboardNodeIds` so these screens use the bottom navigation bar:
  - 2703-11420, 2703-11320, 2808-13611, 2796-13459, 2705-11318, 2705-11274, 2705-11407, 2705-11598, 2829-13820, 2705-11925
  - 2811-13713, 2703-11448, 2705-11387, 2705-11370, 2703-11433, 2811-13885, 2703-11463
  - 2811-14057, 2811-14229, 2811-14401, 2817-15141, 2865-14221, 2824-13910
  - 2811-14573, 2811-15016, 2811-14615, 2811-14657, 2811-14699
  - 2829-13880, 2829-14016, 2829-13914, 2829-13948, 2829-13982

### 2. Prototype Flows (`figma_prototype_flows.dart`)
- Added `Export` → Dashboard (2650-10139) for all Transaction Statement screens: 2705-*, 2796-13459, 2808-13611, 2811-*, 2817-15141, 2824-13910, 2829-*, 2865-14221.
- Existing flows kept:
  - Account (2703-11320) → Transaction Statements → 2703-11420
  - Request Statement (2703-11420) → Transaction Statements card → 2703-11433
  - 2703-11433/11448/11463 → Request Statement → 2703-11420

### 3. Design Screen (`design_screen.dart`)
- Added titles for all 33 nodes → "Transaction Statements".
- Added `_isTransactionStatementOrTargetNode()` for Wallet tab highlighting.
- Updated `_navIndexForNode` so Transaction Statement screens use the Wallet tab (index 2).

### 4. Design 208 Config
- No changes. Prefix inference already maps 2705, 2796, 2808, 2811, 2817, 2824, 2829, 2865 → `transaction_statement`.

## Self-Review Answers

| Screen / Flow | All layers? | Hardcoded? | Layout? | Shadows/radii? | Shared components? |
|---------------|-------------|------------|---------|----------------|--------------------|
| Transaction Statement (2705-*, etc.) | yes | no | yes | yes | yes |
| Request Statement (2703-*) | yes | no | yes | yes | yes |
| Account (2703-11320) | yes | no | yes | yes | yes |
| Smart Target (2446-6865) | yes | no | yes | yes | yes |

## Navigation Flow

1. **Account** → Transaction Statements tile → Request Statement (2703-11420)
2. **Request Statement** → Transaction Statements card → Duration sheet (2703-11433)
3. **Transaction Statement list** (2705-*, 2811-*, etc.) → Export → Dashboard
4. **Smart Target** → Deposit → Target deposit (2502-14046); Create smart target / Recommended / Start Smart Target → Create Target form (2476-8414)

## Notes

- Figma MCP multi-node fetch failed; single-node fetches were used for validation.
- All 33 frames are in `figma_design_mapping` and resolve to the correct routes.
- Transaction Statement screens reuse `TransactionStatementScreenContent` with `showExportButton: true`.
