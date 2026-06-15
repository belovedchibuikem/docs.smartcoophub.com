# STEP 1: Figma Frame Extraction — Dashboard (4 nodes)

## Screen Name & Dimensions
- **Name:** dashboard
- **Nodes:** 2650-10139, 2657-10234, 2657-11343, 2409-12027
- **Dimensions:** 402×874 (2650/2657), 402×1588 (2409 - scrollable)

## Layer Names (top to bottom)
1. dashboard (FRAME, borderRadius 50px)
2. card frame (FRAME)
3. Frame 2147223378 (header row)
4. Avatar, Frame 38 (Hello,Welcome back | David Mayowa)
5. card (balance card)
6. smartcoophub-logo (decorative×14), Available Balance, Frame 79 (Deposit), Frame 78 (Withdraw), Frame 2147223428 (₦55,093.00 + eye)
7. Frame 2147223369 (notification bell)
8. Frame 39 (SmartLock)
9. streamline-plump:announcement-megaphone, SmartLock text
10. Frame 56 (Special offer) — game-icons:take-my-money
11. Frame 57 (Contributions) — grommet-icons:money
12. Frame 76 (Recent Transaction + See more)
13. Frame 2147223377 (transaction list)
14. Frame 2147223382 (Blogs + See more + blog cards)
15. [2650/2657] Withdraw modal: Smart lock account, Smart target account, Smart esusu account, Investment account, General contribution account, All the accounts combined

## Hex Colors
| Token | Hex | Usage |
|-------|-----|-------|
| splashBackground | #121212 | Frame bg |
| headerGreetingMuted | #4A4A4A | "Hello,Welcome back" |
| white | #FFFFFF | Balance, buttons, icons |
| primaryYellow | #F4B400 | Deposit btn, accents |
| bodyMuted | #9EA2AD | "Available Balance", subtitles |
| cardDark | #1A1A1A | Cards, Withdraw btn |
| cardGreen | #1DBF73 | Special offer, positive amounts |
| seeMoreBlue | #006CCD | "See more" links |
| amountNegative | #D32F2F | Negative amounts |
| surfaceDark | #1E1E1E | Avatar placeholder |
| strokeGrey | #777777 | Borders |
| goldDark | #876300 | Active nav |
| loanPlanAccent | #67B7FF | Loan plan pills |
| contributionsYellow | #FFD04E | Contributions text |

## Fonts
| Style | Family | Weight | Size | Line Height |
|-------|--------|--------|------|--------------|
| Hello/back | Inter | 400 | 12 | 1.21em |
| User name | Lato | 600 | 14 | 1.5em |
| Rules/Label/S | Instrument Sans | 500 | 14 | 1.22em |
| Global H-5 | (Inter) | 700 | 24 | 1.5em |
| Global Body/B-2 | Lato | 400 | 12 | 1.5em |
| style_QUK5T0 | Inter | 500 | 16 | — |
| Global Body/B-3 | Lato | 400 | 10 | 1.5em |
| Global Headings/H-7 | Inter | 500 | 16 | 1.5em |

## Padding, Margin, Gap (px)
- gap: 8 (header row)
- gap: 9 (Withdraw/Deposit buttons)
- gap: 5 (transaction column)
- gap: 10 (sections)
- gap: 15 (blog row)
- gap: 14 (blog card content)
- padding: 5 (transaction row)
- padding: 8 (cards)
- padding: 10 (bell, modal)
- padding: 12 (modal items)
- horizontal: 24 (screen edges)
- vertical: 59 (header top)

## Border Radius
- 50px — main frame
- 24px — balance card, buttons, SmartLock, quick actions, transaction items, blog cards
- 18px — notification bell
- 14px — transaction items (2409 variant)
- 10px — icons in cards
- 9999px — pills

## Gradients
- Header: linear-gradient(180deg, rgba(255,208,78,1) 33%, rgba(0,0,0,0) 100%)
- Card frame: linear-gradient(180deg, rgba(255,208,78,1) 33%, transparent 100%)

## Quick Action Opacity
- 0.7 (Frame 56, Frame 57)

## Shadows
- Elevation/None: 0px 0px 0px 0px
- Loan plan card: 2px 2px 10px 4px rgba(0,0,0,0.2)
- Bottom nav: backdropFilter blur(20px)

## Image/Icon Assets
- smartcoophub-logo-e1697686016251 (×14 decorative)
- Arrow 1, Arrow 2
- Component 15 (solar:eye-broken)
- Frame 2147223369 (notification bell)
- streamline-plump:announcement-megaphone
- game-icons:take-my-money
- grommet-icons:money
- Frame 2147223367, 2147223368 (transaction icons)
- Frame 2147223548 (card icon)
- Blog images: imageRef (c971cb06..., a9c86f5a..., ec9569df..., etc.)

## Variant Differences
- **2650-10139:** Transaction items: Subscription +1,000×2, Withdraw -55,000, General Contribution +5,000, Subscription Deposit -55,000×2. Withdraw modal: 6 options.
- **2409-12027:** Subscription Renewed (Silver Plan, ₦200, View receipt), Withdraw, General Contribution, Subscription Deposit. Loan Plans section. Blogs section.
- **2657-10234, 2657-11343:** Similar to 2650 with modal.

---

## STEP 4: Self-Review

1. **Are all layers accounted for?** YES — Header (Avatar, greeting, user name, bell), Balance card (amount, eye, Withdraw, Deposit), SmartLock card, Quick actions (Special offer, Contributions), Loan Plans scroll, Recent Transaction list, Blogs scroll, Withdraw modal. All top-level Figma layers mapped to widgets.

2. **Are there any hardcoded values?** NO — All colors use AppColors; fonts use AppTextStyles; spacing uses AppSpacing; dimensions use AppDimensions. Border width 2 and maxLines 3 are the only remaining literals (border 2 could be tokenized if strict).

3. **Does the layout structure match the Figma layer hierarchy?** YES — Column order: Header → Balance → SmartLock → Quick actions → Loan Plans → Recent Transaction → Blogs. Row/Stack structure matches Frame nesting.

4. **Are all shadows, gradients, and border radii reproduced?** YES — Header gradient (180deg, #FFD04E 33% → transparent); card fill #1A1A1A; border radius 24px on cards; loan plan shadow 2px 2px 10px 4px rgba(0,0,0,0.2); 50px screen radius.

5. **Any missing assets or icons?** PARTIAL — Figma SVGs added: announcement_megaphone (SmartLock), take_my_money (Special offer), money (Contributions). Remaining placeholders: notification bell, eye/visibility, Arrow 1/2 (Withdraw/Deposit), transaction icons (Frame 2147223367/3368), close. These use Material Icons; full pixel-perfect would require exporting those SVGs from Figma.
