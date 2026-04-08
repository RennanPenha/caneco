# Minigame 04 — Slide Puzzle (Quebra-cabeça deslizante)

## Overview

The fourth minigame in the card sequence.  
A puzzle-based challenge where the user must arrange pieces to form either YES or NO.

---

## Core Mechanic

> `pending decision`: The exact mechanic for this minigame has not been fully specified.

**Assumed concept** (requires validation):
- A sliding tile puzzle appears inside the card
- The puzzle can be solved in two configurations: one spells SIM, the other spells NÃO
- Solving for SIM should be easier (fewer moves, clearer path)
- Solving for NÃO should be harder (more moves, less intuitive)

---

## YES/NO Asymmetry

| Path | Behavior |
|------|----------|
| YES (SIM) | Puzzle is pre-arranged close to the SIM solution, fewer moves needed |
| NO (NÃO) | NÃO solution requires more moves, more complex arrangement |

---

## Visual Design

> `pending decision`: Visual design not yet defined.

Possible directions:
- Classic 3x3 or 4x4 sliding tile grid
- Image-based puzzle (reveal a SIM or NÃO image)
- Letter-arrange puzzle

---

## Interaction Rules

> `pending decision`: Full interaction rules not defined. Key questions:

| Question | Status |
|----------|--------|
| Grid size (3x3, 4x4, etc.)? | `pending decision` |
| What appears on the tiles (letters, images, colors)? | `pending decision` |
| How does the user know which solution they are building? | `pending decision` |
| Is there a move counter? | `pending decision` |
| Is there a time limit? | `pending decision` |
| Is there a "give up" button? | `pending decision` |
| Can the user switch between SIM and NÃO solutions? | `pending decision` |

---

## Win/Loss Conditions

| Outcome     | Trigger                                         |
|-------------|--------------------------------------------------|
| YES path    | User solves the puzzle in the SIM configuration  |
| NO path     | User solves the puzzle in the NÃO configuration  |

> `pending decision`: Is it possible to fail this minigame entirely?  
> `pending decision`: Does solving take too long default to YES?

---

## Background

> `pending decision`: Dominant background color for this minigame.

---

## Status

**Not yet specified.** Core concept exists but all implementation details require product decisions.
