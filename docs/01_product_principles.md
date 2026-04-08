# 01 — Product Principles

## Design Philosophy

Caneco is **not** a simple question app.  
It is a **gamified interactive card experience** with a deliberate emotional arc, visual identity, and product logic.

Every decision — from button placement to animation timing — must serve the experience, not just the feature.

---

## Core Pillars

### 1. Playful Provocation
The card exists to tease, challenge, and entertain.  
The question should feel like a dare, a wink, or a nudge — never like a form field.

### 2. Simple Interaction
Every minigame must be immediately understandable.  
If the user needs to read a paragraph to play, the design has failed.

### 3. Premium Visual Presentation
The product must look and feel like a polished, high-quality web product.  
Not a prototype. Not a student project. Not a children's app.

### 4. Clear YES / NO Tension
The entire experience revolves around:
- **YES (SIM)** = the **easier**, shorter, cleaner, more accessible path
- **NO (NÃO)** = the **harder**, denser, more demanding path

This tension must be felt in every minigame, not just stated.

### 5. Short Session Duration
The full play experience should take **2–5 minutes**.  
It is a micro-experience, not a game session.

---

## Core Logic Rules

| Rule | Description |
|------|-------------|
| YES is always easier | Shorter interactions, simpler mechanics, friendlier UI |
| NO is always harder | More effort, more friction, longer path |
| NO is not impossible | The user must still be able to reach NO if they perform well enough |
| Experience is fun, not punitive | Difficulty should feel humorous, not frustrating |
| The card is the center | All interaction happens inside the card container |

---

## MVP Constraints

These are **hard constraints** for the MVP. Do not change them without explicit approval.

| Constraint | Rationale |
|-----------|-----------|
| No custom minigame selection by creator | Fixed order simplifies MVP delivery |
| No login required before checkout | Reduce friction in creator flow |
| No free/demo flow | MVP is paid-only |
| No text-only slides between minigames | All slides are interactive |
| All interaction inside the card | The card is the product boundary |
| Fixed minigame order | MVP does not support customization of sequence |

---

## What Must NOT Happen

These are **anti-patterns** that must be actively avoided:

- ❌ Do not create mechanics that remove player agency entirely
- ❌ Do not make the UI look childish (pastel overload, cartoon icons)
- ❌ Do not add features that were not discussed or documented
- ❌ Do not redesign the product logic without explicit approval
- ❌ Do not replace the fixed minigame flow in the MVP
- ❌ Do not flatten the minigames into generic quiz widgets
- ❌ Do not treat the card as a wrapper — it **is** the experience
- ❌ Do not apply standard SaaS UI patterns that conflict with the product identity

---

## Guiding Question

Before shipping any feature, ask:

> _"Does this make the card experience feel more playful, premium, and emotionally engaging — or does it flatten it into something generic?"_

If the answer is the latter, stop and reassess.

---

## Status

This document is the **source of truth** for product principles.  
If a decision conflicts with these principles, this document prevails until explicitly updated.
