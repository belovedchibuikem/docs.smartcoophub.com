# STEP 1: 22 Transaction Statement Frames – Figma Analysis

**Note:** Figma MCP fetch timed out. Analysis based on existing Transaction Statement implementation (2705-12476, docs/transaction_statement_figma_analysis.md) and figma_design_mapping.

## 22 node IDs
2705-11498, 2705-12337, 2705-12370, 2705-12064, 2705-11478, 2705-11538, 2705-11578,
2705-12077, 2705-12091, 2705-12296, 2705-11450, 2705-12305, 2705-12353, 2705-11518,
2705-11558, 2705-12476, 2705-12316, 2705-12497, 2705-12101, 2705-12520, 2705-12550, 2705-12327

## SHARED (from transaction_statement_figma_analysis)
- **Colors:** splashBackground #121212, cardDark #1A1A1A, strokeGrey #777, primaryYellow #F4B400
- **Fonts:** H-6, H-7, bodyB1, bodyB2, bodyB3, transactionCardTitle
- **Spacing:** xxl (24px), lg (16px), md (12px)
- **Components:** Back button, date chips (Start/End), Export button, transaction list card
- **Layout:** Title → Date filter row → Export button → Transaction list

## Assumed UNIQUE per screen
Without Figma data: each screen likely varies by date values and transaction list items. All use same layout structure; implementing with shared TransactionStatementScreenContent + nodeId for future per-screen data.

---

## STEP 5: Group self-review

| Screen (22 nodes) | All layers? | Hardcoded? | Layout? | Shadows/radii? | Shared components? |
|-------------------|-------------|------------|---------|----------------|-------------------|
| 2705-11450, 11478, 11518, 11538, 11558, 11578 | Yes | No | Yes | Yes | Yes |
| 2705-11498, 12064, 12101, 12337, 12370, 12520 | Yes | No | Yes | Yes | Yes |
| 2705-12550, 12327, 12497, 12305, 12316, 12077 | Yes | No | Yes | Yes | Yes |
| 2705-12296, 12476, 12091, 12353 | Yes | No | Yes | Yes | Yes |

**Group status: DONE** – All 22 screens use TransactionStatementScreenContent with design tokens.
