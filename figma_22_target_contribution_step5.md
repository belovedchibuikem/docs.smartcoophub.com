# STEP 5: Group self-review – 22 Target Contribution frames

## Self-review checklist (per screen type)

### 1. Create PIN / Change PIN (6 screens)
**Node IDs:** 2705-11498, 2705-11478, 2705-11538, 2705-11578, 2705-11518, 2705-11558

| Question | Answer |
|----------|--------|
| Tokens used? | Yes – `AppColors`, `AppSpacing`, `AppTextStyles`, `digitInputBg`, `primaryYellow` |
| Title / subtitle / button correct? | Yes – "Change your PIN", "You will use this 4-digit PIN...", "create 4 Digit PIN" |
| 4×4 digit pad present? | Yes – `CreatePinScreenContent` with `topRowDigits: ['0','0','0','1']` |
| Back button & primary button wired? | Yes – `PrototypeTapScope` + `figma_prototype_flows.dart` connections |
| Dashboard shell? | Yes – all 6 in `_dashboardNodeIds` |

**Prototype flows:** `create 4 Digit PIN` → Dashboard (2650-10139)

---

### 2. Security (1 screen)
**Node ID:** 2705-11450

| Question | Answer |
|----------|--------|
| Tokens used? | Yes |
| Tiles: Change password, Show balance, Change PIN, Change transaction PIN? | Yes – `SecurityScreenContent` |
| Back button wired? | Yes |
| Hotspots wired? | Yes – Change password → 2705-12064, Change PIN → 2705-11498 |
| Dashboard shell? | Yes |
| Entry point? | Account (2703-11320) → Security tile → 2705-11450 |

---

### 3. Change Password (2 screens)
**Node IDs:** 2705-12064, 2705-12370

| Question | Answer |
|----------|--------|
| Tokens used? | Yes |
| Form: Current, New, Confirm fields + Continue? | Yes – `ChangePasswordScreenContent` |
| Primary button wired? | Yes – Continue → Dashboard |
| Dashboard shell? | Yes |

**Prototype flows:** Continue → Dashboard (2650-10139)

---

### 4. Withdrawal Bank (7 screens)
**Node IDs:** 2705-12476, 2705-12337, 2705-12077, 2705-12353, 2705-12497, 2705-12520, 2705-12327

| Question | Answer |
|----------|--------|
| Tokens used? | Yes |
| Variants: verifying (12476), Select Bank (12337), default form? | Yes – `_buildWithdrawalBankContent` handles 12476, 12337, else default |
| Save & Continue wired? | Yes – all 7 → 2705-12550 (Congratulations) |
| Dashboard shell? | Yes |

**Prototype flows:** Save & Continue → Congratulations (2705-12550)

---

### 5. Link Card (5 screens)
**Node IDs:** 2705-12091, 2705-12296, 2705-12305, 2705-12316, 2705-12101

| Question | Answer |
|----------|--------|
| Tokens used? | Yes |
| Form: Card number, Expiry, CVV + Link card? | Yes – `LinkCardScreenContent` |
| Primary button wired? | Yes – Link card → Dashboard |
| Title correct? | Yes – "Link Card" in `_titleForNode` |
| Dashboard shell? | Yes |

**Prototype flows:** Link card → Dashboard (2650-10139)

---

### 6. Congratulations (1 screen)
**Node ID:** 2705-12550

| Question | Answer |
|----------|--------|
| Tokens used? | Yes |
| Success message + Go back home? | Yes – `WithdrawalSuccessScreenContent` |
| Primary button wired? | Yes – Go back home → Dashboard |
| Dashboard shell? | Yes |

**Prototype flows:** Go back home → Dashboard (2650-10139)

---

## Summary

| Screen type | Count | Status |
|-------------|-------|--------|
| Create PIN / Change PIN | 6 | Implemented |
| Security | 1 | Implemented |
| Change Password | 2 | Implemented |
| Withdrawal Bank | 7 | Implemented |
| Link Card | 5 | Implemented |
| Congratulations | 1 | Implemented |
| **Total** | **22** | All complete |

---

## Navigation flows verified

1. **Account → Security** – 2703-11320 → Security tile → 2705-11450  
2. **Security → Change password** – 2705-11450 → Change password → 2705-12064  
3. **Security → Change PIN** – 2705-11450 → Change PIN → 2705-11498  
4. **Change PIN → Dashboard** – create 4 Digit PIN → 2650-10139  
5. **Change Password → Dashboard** – Continue → 2650-10139  
6. **Withdrawal Bank → Congratulations** – Save & Continue → 2705-12550  
7. **Congratulations → Dashboard** – Go back home → 2650-10139  
8. **Link Card → Dashboard** – Link card → 2650-10139  

---

## Note on Flow 11

`flow11StartNodeId = '2705-12476'` (Withdrawal Bank – verifying state). If Flow 11 was intended for a separate Transaction Statement prototype, the start node may need to be updated to a different Figma node ID.
