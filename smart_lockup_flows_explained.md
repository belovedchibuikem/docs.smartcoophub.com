# Smart Lockup – Two Designs & Per-Frame Variants

There are **two distinct design flows** for Smart Lockup in Figma, and the current implementation was collapsing them into one layout.

---

## Flow A: Smart Lookup Entry (Simple Lock Option)

**Figma nodes:** `2409-11380`, `2409-11468`

**Layout:**
- Title + subtitle text
- Single card: Amount to lock (₦0) + Lock duration (3 months)
- Primary CTA: "Lock Savings" or "Create smart lockup"

**Current widget:** `SmartLookupScreenContent` ✓ (correct mapping)

---

## Flow B: Smart Lookup Dashboard (Full Dashboard)

**Figma nodes:** `2409-11162`, `2409-11540`, `2869-14235`, `2872-14331`, `2873-14614`, `2409-11657`, `2875-14836`, `2409-11863`, `2409-11935`

**Current widget:** `SmartLookupDashboardScreenContent` – but **one layout was used for all**, while Figma has different variants:

| Node ID      | Figma variant              | What should show                                                |
|-------------|----------------------------|-----------------------------------------------------------------|
| **2409-11162** | Empty / first-time        | Balance card, Recommendations, Ongoing/Paid Back tabs, **empty state** "You have not locked up any cash yet...", **no transactions** |
| **2409-11540** and dashboards 1–6 | With content    | Balance card, Recommendations, Ongoing/Paid Back with **lockup cards**, **Transactions** |
| **2409-11863**, **2409-11935** | Multi-lock          | Multiple lock cards, recommendations, Create smart lockup      |

---

## What Was Wrong

1. **2409-11162** (empty entry) was rendered like 2409-11540: with lockup cards and transactions instead of the empty state.
2. All dashboard nodes shared the same content; Figma has different layouts per frame.
3. The empty-state text ("You have not locked up any cash yet...") was missing.
4. Order of sections and presence of elements differed from Figma.

---

## Fix (applied)

- `SmartLookupDashboardScreenContent` is now **node-aware** via `nodeId` parameter.
- For `2409-11162`: shows empty state ("You have not locked up any cash yet...") with padlock icon, no lockup cards, no Transactions section.
- For `2409-11540`, `2869-14235`, `2872-14331`, `2873-14614`, `2409-11657`, `2875-14836`: shows lockup cards and Transactions.
- For `2409-11863`, `2409-11935`: shows lockup cards and Transactions (multi-lock variant).
