# 03 — Context Query Protocol

## Purpose

This document defines how to resolve uncertainty before implementing features.  
It prevents the agent from filling gaps with generic assumptions that break the product.

---

## When to Consult Context

Always consult project documentation when:

| Trigger | Example |
|---------|---------|
| A mechanic is not fully specified | "How many lives in this minigame?" |
| A screen has multiple possible interpretations | "Should the help modal appear on first load?" |
| A minigame rule may affect UX or logic | "Does failing this minigame end the card or just skip?" |
| Checkout or payment flow is involved | "When is the Shopify link generated?" |
| Card creator behavior is unclear | "Can the creator preview the card before paying?" |
| Art direction or UI hierarchy is relevant | "Should this background be red or adapt to the minigame?" |
| A feature is not mentioned in any document | "Should we add sound effects?" |

---

## Preferred Decision Protocol

When uncertainty arises, follow this escalation protocol:

```
Step 1 → Check 00_project_overview.md
Step 2 → Check 01_product_principles.md
Step 3 → Check 05_uiux_direction.md
Step 4 → Check 04_art_direction.md
Step 5 → Check relevant minigame doc (07_minigames/*.md)
Step 6 → If still unclear → mark as `pending decision`
```

**Never skip to implementation if steps 1–5 do not resolve the ambiguity.**

---

## What NOT to Do

| Anti-Pattern | Why It's Wrong |
|-------------|----------------|
| Fill missing product logic with generic assumptions | Caneco is not a generic app — defaults may conflict with core logic |
| Use common marketplace or e-commerce patterns | The product is a card experience, not a storefront |
| Flatten minigames into generic widgets | Each minigame has a specific mechanic, visual identity, and emotional purpose |
| Replace visual storytelling with technical placeholders | A grey box is never an acceptable stand-in for game content |
| Silently decide mechanics | A decision made without documentation becomes a hidden assumption |

---

## Expected Output When Ambiguity Is Found

If a decision is unclear, the agent must:

1. **Identify** the ambiguity clearly
2. **Explain** why it affects implementation
3. **Suggest** 1 to 3 possible interpretations
4. **Wait** for approval if the decision is product-critical
5. **Mark** it as `pending decision` in the relevant document

### Example

```
⚠️ PENDING DECISION: Minigame failure behavior

Ambiguity: It is not defined what happens when the recipient fails 
a minigame that uses a life system. Does the card end? Does the 
minigame restart? Does it skip to the next?

Impact: This affects game flow, progression logic, and final answer tracking.

Options:
  A) Card ends immediately → NO is recorded
  B) Minigame restarts with fresh lives
  C) Minigame is skipped, next one loads

Status: Waiting for product owner decision.
```

---

## Domains That Require Explicit Decisions

The following domains must **never** be decided silently:

- ⚠️ Minigame mechanics (rules, difficulty, win/loss conditions)
- ⚠️ Checkout flow (what happens before, during, and after payment)
- ⚠️ Main visual structure (card layout, background behavior)
- ⚠️ Progression logic (what happens between minigames)
- ⚠️ Creator behavior (what the creator sees, builds, and receives)
- ⚠️ Recipient behavior (what the recipient experiences and how answers are tracked)

---

## Status

This protocol is **operationally binding**.  
Any feature implementation that bypasses this protocol should be flagged for review.
