# 02 — Agent Rules and Good Practices

## Purpose

This document defines the behavioral rules for any AI agent (or developer) working on the Caneco project.  
It exists to prevent hallucination, scope drift, and silent decisions that break product coherence.

---

## General Behavior

1. **Before implementing any feature**, always check the project documents first.
2. **Before making any product decision**, consult the documents in order.
3. **If context is missing**, do not guess — mark the issue as `pending decision`.
4. **If a document and code conflict**, the document prevails until explicitly updated.

---

## Mandatory Consultation Order

Before making product, UX, or visual decisions, consult these documents in this order:

1. `00_project_overview.md` — What is the product?
2. `01_product_principles.md` — What are the rules?
3. `06_mvp_scope.md` — What is in scope?
4. `03_context_query_protocol.md` — How to handle ambiguity?
5. `04_art_direction.md` — What does it look like?
6. `05_uiux_direction.md` — How does it behave?

If the relevant minigame has its own document under `07_minigames/`, consult that too.

---

## Anti-Hallucination Rules

| Rule | Description |
|------|-------------|
| Never invent product rules | If a rule isn't documented, it doesn't exist yet |
| Never assume minigame mechanics | Each minigame has specific behavior — check first |
| Never change core UX structure without confirmation | Card layout, flow order, and YES/NO logic are protected |
| Never create generic SaaS patterns | If a pattern conflicts with the card experience, reject it |
| Ask or mark as pending | If uncertain, ask the user or flag as `pending decision` |

---

## Coding Rules

| Rule | Details |
|------|---------|
| Code comments in English | All inline comments and documentation strings |
| Modular structure preferred | Prefer small, focused modules and components |
| Avoid unnecessary dependencies | Only add libraries when clearly justified |
| Prioritize readability | Code should be understandable to a new developer |
| Clean up resources | Remove event listeners, clear timers, cancel animation loops on unmount |
| Responsive behavior | All UI must work on desktop and mobile |
| Use CSS Modules | Prefer CSS Modules for component-level styling |
| Use CSS Variables | Global tokens defined in a shared variables file |

---

## Product Implementation Rules

| Rule | Description |
|------|-------------|
| Creator flow ≠ Recipient flow | These are **separate experiences** and must be treated independently |
| The card is the center | The interactive card is always the visual and functional center of the recipient experience |
| Card is visually dominant | The card must stand out over the page background at all times |
| YES/NO logic is asymmetrical | YES = easier, NO = harder — this must be reflected in every interaction |
| Fixed minigame order in MVP | The sequence is predefined, not user-configurable |

---

## Decision Logging

When a `pending decision` is identified, it should be logged with:

- **What** is the ambiguity
- **Where** it affects the implementation
- **Why** it cannot be resolved with existing documentation
- **Suggested options** (1–3 possible interpretations, if applicable)

---

## Status

This document is **operationally binding**.  
Any agent or developer working on the project must follow these rules.  
Violations of these rules should be treated as bugs.
