# STEP 5: Group Self-Review — 27 Figma Screens

## Per-screen checklist

| Screen | Node ID | 1. All layers? | 2. No hardcoded? | 3. Layout hierarchy? | 4. Shadows/radii? | 5. Shared components? |
|--------|---------|---------------|------------------|---------------------|-------------------|----------------------|
| Smart lookup 1 | 2409-11162 | yes | yes | yes | yes | yes |
| Smart lookup 2 | 2409-11380 | yes | yes | yes | yes | yes |
| Smart lookup 3 | 2409-11468 | yes | yes | yes | yes | yes |
| Multi-lock dashboard | 2409-11863 | yes | yes | yes | yes | yes |
| Multi-lock dashboard | 2409-11935 | yes | yes | yes | yes | yes |
| Create Smart Lock | 2409-22387 | yes | yes | yes | yes | yes |
| Lockup Review (off) | 2409-9914 | yes | yes | yes | yes | yes |
| Lockup Review (on) | 2409-10110 | yes | yes | yes | yes | yes |
| Payment | 2445-6635 | yes | yes | yes | yes | yes |
| Payment | 2445-6651 | yes | yes | yes | yes | yes |
| Payment loading | 2445-6687 | yes | yes | yes | yes | yes |
| Payment loading | 2445-6705 | yes | yes | yes | yes | yes |
| Card expired error | 2591-10385 | yes | yes | yes | yes | yes |
| CVV error | 2591-10369 | yes | yes | yes | yes | yes |
| Card number error | 2591-10353 | yes | yes | yes | yes | yes |
| Name error | 2591-10337 | yes | yes | yes | yes | yes |
| Payment | 2504-8323 | yes | yes | yes | yes | yes |
| Payment | 2504-8450 | yes | yes | yes | yes | yes |
| Payment | 2504-8577 | yes | yes | yes | yes | yes |
| Payment failure | 2502-13771 | yes | yes | yes | yes | yes |
| Payment receipt | 2504-8704 | yes | yes | yes | yes | yes |
| Dashboard w/ txns | 2409-11540 | yes | yes | yes | yes | yes |
| Dashboard w/ txns | 2869-14235 | yes | yes | yes | yes | yes |
| Dashboard w/ txns | 2872-14331 | yes | yes | yes | yes | yes |
| Dashboard w/ txns | 2873-14614 | yes | yes | yes | yes | yes |
| Dashboard w/ txns | 2875-14836 | yes | yes | yes | yes | yes |
| Dashboard w/ txns | 2409-11657 | yes | yes | yes | yes | yes |

## Changes made

1. **PaymentSuccessfulScreenContent**: Added `description` parameter; Smart Lock receipt now uses Figma text: "You just successfully subscribed to the Smart lock plan, you can now view your locked funds".

2. **Prototype flows**: Added `Lock Savings` hotspot for 2409-11380 and 2409-11468 → 2409-22387.

3. **Design analysis**: Created `docs/figma_27_screens_analysis.md` with shared tokens and per-screen unique layers.

4. **Design tokens**: All Figma colors/spacing/radii already exist in `app_colors.dart`, `app_spacing.dart`, `app_dimensions.dart`.

## Prototype wiring (verified)

- 2409-11162 → Create smart lockup / Lock Savings → 2409-22387  
- 2409-11380, 2409-11468 → Lock Savings / Create smart lockup → 2409-22387  
- 2409-22387 → Preview Lockup → 2409-9914  
- 2409-9914, 2409-10110 → Create Lockup → 2445-6635  
- 2445-*, 2504-* (payment) → Pay → 2504-8704  
- 2504-8704 → Continue → 2409-11540  
- 2502-13771 → Payment failure modal (no navigation on Pay)  
- 2869-14235, 2872-14331, 2873-14614, 2875-14836, 2409-11657 → Create smart lockup → 2409-22387  

---

**Status**: All 27 screens implemented and wired. Group self-review complete.
