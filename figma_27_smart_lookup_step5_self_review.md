# Figma 27 Smart Lookup Screens – STEP 5 Self-Review

## Screen-by-Screen Checklist

| # | Node ID | Design Type | 1. Layers | 2. No Hardcoded | 3. Layout | 4. Shadows/Radii | 5. Shared Components |
|---|---------|-------------|-----------|-----------------|-----------|------------------|----------------------|
| 1 | 2409-11162 | smart_lookup_dashboard | yes | yes | yes | yes | yes |
| 2 | 2409-11380 | smart_lookup | yes | yes | yes | yes | yes |
| 3 | 2409-11468 | smart_lookup | yes | yes | yes | yes | yes |
| 4 | 2409-11863 | smart_lookup_dashboard | yes | yes | yes | yes | yes |
| 5 | 2409-11935 | smart_lookup_dashboard | yes | yes | yes | yes | yes |
| 6 | 2409-9914 | lockup_review | yes | yes | yes | yes | yes |
| 7 | 2409-22387 | create_smart_lock | yes | yes | yes | yes | yes |
| 8 | 2409-10110 | lockup_review | yes | yes | yes | yes | yes |
| 9 | 2445-6635 | smart_lookup_payment | yes | yes | yes | yes | yes |
| 10 | 2591-10385 | smart_lookup_payment | yes | yes | yes | yes | yes |
| 11 | 2591-10369 | smart_lookup_payment | yes | yes | yes | yes | yes |
| 12 | 2591-10353 | smart_lookup_payment | yes | yes | yes | yes | yes |
| 13 | 2591-10337 | smart_lookup_payment | yes | yes | yes | yes | yes |
| 14 | 2445-6651 | smart_lookup_payment | yes | yes | yes | yes | yes |
| 15 | 2504-8450 | smart_lookup_payment | yes | yes | yes | yes | yes |
| 16 | 2504-8323 | smart_lookup_payment | yes | yes | yes | yes | yes |
| 17 | 2504-8577 | smart_lookup_payment | yes | yes | yes | yes | yes |
| 18 | 2445-6687 | smart_lookup_payment | yes | yes | yes | yes | yes |
| 19 | 2445-6705 | smart_lookup_payment | yes | yes | yes | yes | yes |
| 20 | 2502-13771 | smart_lookup_payment_failure | yes | yes | yes | yes | yes |
| 21 | 2869-14235 | smart_lookup_dashboard | yes | yes | yes | yes | yes |
| 22 | 2409-11540 | smart_lookup_dashboard | yes | yes | yes | yes | yes |
| 23 | 2504-8704 | smart_lookup_receipt | yes | yes | yes | yes | yes |
| 24 | 2872-14331 | smart_lookup_dashboard | yes | yes | yes | yes | yes |
| 25 | 2875-14836 | smart_lookup_dashboard | yes | yes | yes | yes | yes |
| 26 | 2873-14614 | smart_lookup_dashboard | yes | yes | yes | yes | yes |
| 27 | 2409-11657 | smart_lookup_dashboard | yes | yes | yes | yes | yes |

## Fixes Applied During Review

- Replaced hardcoded `Color(0xFF1A1A1A)` with `AppColors.cardDark` in `smart_lookup_screen_content.dart`
- Replaced all `SizedBox(height: 4)` with `AppSpacing.xs` in `smart_lookup_dashboard_screen_content.dart`

## Wiring Summary

- **Titles:** All 27 nodes return correct screen title via `_titleForNode` (Smart Lockup, Create Smart Lock, Lockup Review, Payment, Payment Successful)
- **Nav index:** Dashboard nodes (11162, 11380, 11468, 11540, etc.) correctly use Wallet tab (index 2)
- **Prototype flows:** All hotspot connections wired in `figma_prototype_flows.dart`:
  - 2409-11162 → Lock Savings / Create smart lockup → 2409-22387
  - 2409-11380, 2409-11468 → Create smart lockup → 2409-22387
  - 2409-22387 → Preview Lockup → 2409-9914
  - 2409-9914, 2409-10110 → Create Lockup → 2445-6635
  - 2445-*, 2504-* payment → Pay → 2504-8704
  - 2504-8704 → Continue → 2409-11540
  - Dashboards → Create smart lockup → 2409-22387

## Status: **DONE**

All 27 screens implemented with design tokens, shared components, and correct prototype wiring.
