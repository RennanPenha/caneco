# Minigame 05 — Narrow Path (Caminho Estreito)

## Overview

The fifth and final minigame in the card sequence.  
A dexterity-based challenge where the user must navigate a narrow path to reach NO, while YES is immediately accessible.

---

## Core Mechanic

> `pending decision`: The exact mechanic for this minigame has not been fully specified.

**Assumed concept** (requires validation):
- The card shows a visual path or maze
- YES (SIM) is at the easy end — close, obvious, wide path
- NO (NÃO) is at the hard end — far, narrow, requires precision
- The user must guide a cursor/finger through the narrow path to reach NÃO without going out of bounds

---

## YES/NO Asymmetry

| Path | Behavior |
|------|----------|
| YES (SIM) | Immediately accessible, no dexterity required |
| NO (NÃO) | Requires navigating a narrow/difficult path successfully |

---

## Visual Design

> `pending decision`: Visual design not yet defined.

Possible directions:
- A curving narrow corridor rendered in 2D
- A tightrope/balance visual
- A labyrinth with a short SIM exit and a long NÃO exit

---

## Interaction Rules

> `pending decision`: Full interaction rules not defined. Key questions:

| Question | Status |
|----------|--------|
| What input controls movement (drag, tilt, mouse)? | `pending decision` |
| How narrow is the path? | `pending decision` |
| What happens if the user goes out of bounds? | `pending decision` |
| Is there a life/attempts system? | `pending decision` |
| Is there a time limit? | `pending decision` |
| Does the path get narrower over time? | `pending decision` |
| How long is the path? | `pending decision` |

---

## Win/Loss Conditions

| Outcome     | Trigger                                         |
|-------------|--------------------------------------------------|
| YES path    | User taps SIM (immediately available) → proceeds |
| NO path     | User navigates the narrow path and reaches NÃO   |

> `pending decision`: What happens if the user fails the path? Back to start? Life lost? Auto-YES?  
> `pending decision`: Is this the final minigame before the "reveal" moment?

---

## Background

> `pending decision`: Dominant background color for this minigame.

---

## Status

**Not yet specified.** Core concept exists but all implementation details require product decisions.
