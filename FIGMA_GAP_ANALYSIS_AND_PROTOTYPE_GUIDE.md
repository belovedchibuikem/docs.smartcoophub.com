# Figma Gap Analysis & Prototype Wiring Guide

## 1. Missing Widgets & Screens

### 1.1 Reusable Components (from `figma_design_specs_208.json`)

| Component | Status | Notes |
|-----------|--------|-------|
| **AppPrimaryButton** | ❌ Missing | Solid, L/S sizes. Used across all screens. |
| **AppOutlineButton** | ❌ Missing | Outline variant. Back buttons currently use raw `OutlinedButton`. |
| **AppPill** | ❌ Missing | Brand 1, Fill, Simple, S. Tags, cooperative labels. |
| **AppAvatar** | ❌ Missing | Neutral, Full Image, M size. Profile, lists. |
| **AppInputField** | ❌ Missing | Default, Phone, Tags; M/L. Forms, guarantors. |
| **Grabber** | ✅ Partial | In `ChooseGroupBottomSheet` (36×5 #333). Not extracted as reusable. |
| **Bottom Nav (Component 14)** | ❌ Missing | Account, Loan, Home, Wallet. Tab bar navigation. |

### 1.2 Modals / Overlays

| Modal | Status | Notes |
|-------|--------|-------|
| **LoanSummaryBottomSheet** | ❌ Missing | From loan_royal_nmp childPatterns. |
| **ProfilePhotoBottomSheet** | ❌ Missing | Avatar picker / photo sheet for profile. |
| **ChooseGroupBottomSheet** | ✅ Exists | Has Grabber, blur backdrop, search. |

### 1.3 Screen Variants (by design type)

| Design Type | Spec Variants | Implemented | Gap |
|-------------|---------------|-------------|-----|
| **profile_splash** | ~12 (splash 11–21) | 1 generic | Photo sheet, edit vs view modes |
| **loan_royal_nmp** | ~40+ (Royal nmp 3, 4, 6, 67, 87, 113, 115) | 1 generic | Loan Summary modal, Success illustration, guarantor flow |
| **loan_plans** | 1 | 1 ✅ | — |
| **transaction_statement** | ~30+ | 1 generic | Date filter variants, export options |
| **payment_method** | ~25+ | 1 (from original 81) | Order summary variants |
| **create_target** | ~15 | 1 generic | Frequency picker, target type variants |
| **live_chat_notifications** | 2 | 1 generic | Notifications list vs Chat UI |
| **smart_lookup** | 1 | 1 ✅ | — |

### 1.4 App Shell

| Item | Status |
|------|--------|
| **Main scaffold with bottom nav** | ❌ No shell. Design Gallery is standalone. |
| **Tab routing (Account/Loan/Home/Wallet)** | ❌ Not implemented. |
| **Shell wrapping design screens** | ❌ DesignScreen is full-screen, no tab bar. |

---

## 2. Adding Figma Prototype Animations & Navigation

### 2.1 How Figma Stores Prototype Data

Figma prototypes use:

- **Connections**: Hotspot → destination frame (and optionally overlay).
- **Transition**: Type, direction, duration, easing.
- **Trigger**: On click, tap, hover, etc.

**Figma Plugin API** (full details):

```ts
// Transition types
"DISSOLVE" | "SMART_ANIMATE" | "SCROLL_ANIMATE"  // Simple
"MOVE_IN" | "MOVE_OUT" | "PUSH" | "SLIDE_IN" | "SLIDE_OUT"  // Directional (+ LEFT/RIGHT/TOP/BOTTOM)

// Easing
"EASE_IN" | "EASE_OUT" | "LINEAR" | "CUSTOM_CUBIC_BEZIER" | "CUSTOM_SPRING" | ...
```

**REST API** (limited): `transitionNodeID`, `transitionDuration`, `transitionEasing`.

### 2.2 Extracting Prototype Data

**Option A: Figma Plugin (recommended)**

1. Create a plugin that reads prototype connections via `node.prototypeConnections` (or equivalent).
2. For each connection, read:
   - `destinationId` (frame node ID)
   - `transition` (type, direction, duration, easing)
   - Trigger (e.g. OnClick)
3. Export to JSON, e.g.:

```json
{
  "connections": [
    {
      "sourceNodeId": "2409-9848",
      "sourceNodeName": "Royal nmp 3",
      "trigger": "ON_CLICK",
      "destinationNodeId": "2409-11027",
      "destinationNodeName": "Royal nmp 4",
      "transition": {
        "type": "PUSH",
        "direction": "LEFT",
        "duration": 300,
        "easing": "EASE_IN_AND_OUT"
      }
    }
  ]
}
```

**Option B: Manual Flow Mapping**

1. Open Figma prototype.
2. Document flows: e.g. Loan Plans → Royal nmp 3 → Royal nmp 4 → Loan Summary modal.
3. Add `figma_prototype_flows.json` with source node → destination node → transition.

### 2.3 Implementing in Flutter

**Step 1: Map Node IDs to Routes**

You already have `nodeIdToRoute` in `FigmaDesignMapping`. For prototype wiring, add:

```dart
// Reverse: route -> design index for lookup
static int? designIndexForNode(String nodeId) {
  final route = nodeIdToRoute[nodeId];
  if (route == null) return null;
  return int.tryParse(route.replaceAll('/design/', ''));
}
```

**Step 2: Custom Page Transitions**

Map Figma transitions to Flutter `PageRouteBuilder`:

| Figma Transition | Flutter Equivalent |
|------------------|-------------------|
| `PUSH` + LEFT | `SlideTransition` (slide from right) or `CupertinoPageRoute` |
| `SLIDE_IN` + BOTTOM | Bottom sheet or `SlideTransition` from bottom |
| `DISSOLVE` | `FadeTransition` |
| `SMART_ANIMATE` | `Hero` + shared element, or `AnimatedSwitcher` |

**Step 3: Custom GoRouter Transitions**

```dart
GoRoute(
  path: '/design/:id',
  builder: (context, state) => ...,
  pageBuilder: (context, state) {
    return CustomTransitionPage(
      key: state.pageKey,
      child: DesignScreen(...),
      transitionsBuilder: (context, animation, secondaryAnimation, child) {
        // Match Figma: PUSH + LEFT
        const begin = Offset(1.0, 0.0);  // from right
        const end = Offset.zero;
        const curve = Curves.easeInOutCubic;
        var tween = Tween(begin: begin, end: end).chain(
          CurveTween(curve: curve),
        );
        return SlideTransition(
          position: animation.drive(tween),
          child: child,
        );
      },
    );
  },
),
```

**Step 4: Wire OnTap/OnPress to Navigation**

In each screen widget, replace `onPressed: () {}` with:

```dart
onPressed: () {
  final nextNodeId = FigmaPrototypeFlows.nextNodeFor(currentNodeId, 'apply_button');
  if (nextNodeId != null) {
    final nextIndex = FigmaDesignMapping.designIndexForNode(nextNodeId);
    if (nextIndex != null) context.push('/design/$nextIndex');
  }
},
```

**Step 5: Prototype Flow Config**

Create `lib/core/constants/figma_prototype_flows.dart`:

```dart
/// Maps (sourceNodeId, hotspotId) -> (destinationNodeId, transitionType).
class FigmaPrototypeFlows {
  static const Map<String, Map<String, PrototypeConnection>> connections = {
    '2409-9206': {  // Loan plans
      'royal_nmp_card': PrototypeConnection('2409-9848', 'PUSH'),
    },
    '2409-9848': {  // Royal nmp 3
      'apply_button': PrototypeConnection('2409-11027', 'PUSH'),
    },
    '2409-11027': {
      'confirm': PrototypeConnection('2409-11038', 'PUSH'),
      'summary_modal': PrototypeConnection('modal-loan-summary', 'SLIDE_IN_BOTTOM'),
    },
    // ... add from manual audit or plugin export
  };

  static PrototypeConnection? nextNodeFor(String sourceNodeId, String hotspotId) =>
      connections[sourceNodeId]?[hotspotId];
}

class PrototypeConnection {
  final String destinationNodeId;
  final String transitionType;
  const PrototypeConnection(this.destinationNodeId, this.transitionType);
}
```

### 2.4 Animation Duration & Easing

Figma default: ~300ms, ease-in-out. In Flutter:

```dart
const kFigmaTransitionDuration = Duration(milliseconds: 300);
const kFigmaTransitionCurve = Curves.easeInOutCubic;
```

### 2.5 Bottom Sheet as Overlay

For modals (Loan Summary, Profile Photo):

```dart
showModalBottomSheet(
  context: context,
  backgroundColor: Colors.transparent,
  isScrollControlled: true,
  builder: (context) => LoanSummaryBottomSheet(...),
);
```

Use `ChooseGroupBottomSheet` as the pattern (Grabber, blur, rounded top).

---

## 3. Recommended Implementation Order

1. **Create reusable components**  
   `AppPrimaryButton`, `AppOutlineButton`, `AppPill`, `AppAvatar`, `AppInputField` – reuse in all 208 screens.

2. **Extract Grabber widget**  
   From `ChooseGroupBottomSheet` → `lib/core/widgets/grabber.dart`.

3. **Add LoanSummaryBottomSheet & ProfilePhotoBottomSheet**  
   From loan_royal_nmp and profile_splash childPatterns.

4. **Manual prototype audit**  
   In Figma, click through flows and document connections in `figma_prototype_flows.json` or `.dart`.

5. **Custom route transitions**  
   Add `pageBuilder` with `CustomTransitionPage` to `/design/:id` and other key routes.

6. **Wire CTAs to navigation**  
   Use `FigmaPrototypeFlows` and `context.push()` in each screen.

7. **App shell with bottom nav**  
   Add `MainShellScreen` with tabs (Account, Loan, Home, Wallet) and route designs into it where appropriate.

8. **Figma plugin (optional)**  
   Build a plugin to export prototype connections to JSON for automatic flow updates.
