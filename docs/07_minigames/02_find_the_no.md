# Minigame 02 — Find the NO (Encontre o NÃO)

## Overview

The second minigame in the card sequence.  
A visual search challenge where the recipient must find the NO option hidden among decoys.

---

## Core Mechanic

> `pending decision`: The exact mechanic for this minigame has not been fully specified.

**Assumed concept** (requires validation):
- The screen shows multiple elements (buttons, icons, or text)
- Most of them say SIM / YES or are decoys
- The user must find and tap the one real NÃO to choose NO
- Tapping SIM is easy — it's everywhere

---

## YES/NO Asymmetry

| Path | Behavior |
|------|----------|
| YES (SIM) | SIM options are abundant and easy to find. Tap any one. |
| NO (NÃO) | NÃO is hidden, small, camouflaged, or hard to locate. |

---

## Visual Design

> `pending decision`: Visual design not yet defined.

Possible directions:
- A grid of SIM buttons with one hidden NÃO
- A "Where's Waldo"-style visual search
- A swarm of floating SIM elements with NÃO disguised among them

---

## Interaction Rules

> `pending decision`: Full interaction rules not defined. Key questions:

| Question | Status |
|----------|--------|
| How many decoy SIM elements? | `pending decision` |
| Is NÃO visually different or identical? | `pending decision` |
| Does the field change/shuffle over time? | `pending decision` |
| Is there a time limit? | `pending decision` |
| Is there a life/attempts system? | `pending decision` |
| What counts as "finding" NÃO? | `pending decision` |

---

## Win/Loss Conditions

| Outcome     | Trigger                                         |
|-------------|--------------------------------------------------|
| YES path    | User taps any SIM element → proceeds            |
| NO path     | User finds and taps the hidden NÃO → proceeds   |

> `pending decision`: What happens if the user runs out of time (if time-limited)?

---

## Background

> `pending decision`: Dominant background color for this minigame.

---

## Status

**Not yet specified.** Core concept exists but all implementation details require product decisions.
