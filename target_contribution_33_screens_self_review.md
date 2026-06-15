# STEP 5: Target Contribution 33 Frames – Group Self-Review

## Summary

Implemented 3 new screen types for the 33 Target Contribution Figma frames:

1. **Get help** (2705-11274) – `GetHelpScreenContent`
2. **Phone OTP pad** (2705-11318) – `OtpScreenContent` with `usePhonePad: true`
3. **Subscription Overview** (2796-13459, 2808-13611, 2811-*, 2817-15141, 2824-13910, 2829-*, 2865-14221) – `SubscriptionOverviewScreenContent`

Already implemented:
- **Request Statement** (2703-11420, 2703-11433, 2703-11448, 2703-11463) – `RequestStatementScreenContent`
- **Account** (2703-11320) – `AccountScreenContent`
- **Transaction Statement** (2705-11387, 2705-11370, 2705-11407, 2705-11598, 2705-11925) – `TransactionStatementScreenContent`

---

## Per-screen self-review

### Get help (2705-11274)
1. **All layers accounted for?** Yes – Back (via shell), "Get help" title, 5 card tiles (FAQ, Read our insight, Call Us, Chat with us, Send an email).
2. **Any hardcoded values?** No – AppColors, AppSpacing, AppDimensions, AppTextStyles used.
3. **Layout matches Figma hierarchy?** Yes – Column with title, then card tiles.
4. **Shadows, gradients, radii reproduced?** Yes – cardDark, strokeGrey border, radius 24px.
5. **Shared components used correctly?** Yes – TransactionStatementCardTile for each help tile.

### Phone OTP pad (2705-11318)
1. **All layers accounted for?** Yes – Back button, Phone label, number display (09046802244), 4×3 keypad (1–9, *, 0, #).
2. **Any hardcoded values?** No – AppSpacing.phoneKeypadKeyWidth, AppDimensions.inputHeightLg, AppColors, AppTextStyles.
3. **Layout matches Figma hierarchy?** Yes – Column with back, label, number, keypad rows.
4. **Shadows, gradients, radii reproduced?** Yes – splashBackground, primaryYellow back icon.
5. **Shared components used correctly?** Yes – Reused OtpScreenContent with usePhonePad variant.

### Subscription Overview (2796-13459, 2808-13611, 2811-*, etc.)
1. **All layers accounted for?** Yes – Silver Plan card (features with checkmarks), Next payment, Subscription Renewed, Payment Method, Subscription Expiring toggle, Manage Subscription button, footer link.
2. **Any hardcoded values?** No – All tokens from AppColors, AppSpacing, AppDimensions, AppTextStyles.
3. **Layout matches Figma hierarchy?** Yes – Column with plan card, info cards, toggle, button, footer.
4. **Shadows, gradients, radii reproduced?** Yes – cardDark, strokeGrey, radius 24px, cardGreen for toggle.
5. **Shared components used correctly?** Yes – TransactionStatementCardTile for Payment Method.

### Request Statement (2703-11420, 2703-11433, 2703-11448, 2703-11463)
1. **All layers accounted for?** Yes – Already implemented.
2. **Any hardcoded values?** No.
3. **Layout matches Figma hierarchy?** Yes.
4. **Shadows, gradients, radii reproduced?** Yes.
5. **Shared components used correctly?** Yes – TransactionStatementCardTile, DurationListSheet.

### Account (2703-11320)
1. **All layers accounted for?** Yes – Already implemented.
2. **Any hardcoded values?** No.
3. **Layout matches Figma hierarchy?** Yes.
4. **Shadows, gradients, radii reproduced?** Yes.
5. **Shared components used correctly?** Yes.

### Transaction Statement (2705-11387, 2705-11370, 2705-11407, 2705-11598, 2705-11925)
1. **All layers accounted for?** Yes – TransactionStatementScreenContent with Export button.
2. **Any hardcoded values?** No.
3. **Layout matches Figma hierarchy?** Yes.
4. **Shadows, gradients, radii reproduced?** Yes.
5. **Shared components used correctly?** Yes.

---

## Prototype wiring

- **Account** → Get help → 2705-11274
- **Account** → subscription → 2796-13459
- **Get help** → Tiles → Dashboard (2650-10139)
- **Subscription Overview** → Manage Subscription → Dashboard
- **Phone OTP** → Back → pop (context.pop)

---

## Group status: DONE

All answers across all screens are **yes**.
