# Minigame 01 — Slippery Button (Botão Escorregadio)

## Overview

The first minigame in the card sequence.  
A simple, immediately understandable interaction that introduces the YES/NO asymmetry.

---

## Core Mechanic

- Two buttons appear: **SIM** (YES) and **NÃO** (NO)
- The **SIM** button stays put and is easy to click
- The **NÃO** button **escapes** the cursor/finger — it moves away when the user tries to click it

---

## YES/NO Asymmetry

| Path | Behavior |
|------|----------|
| YES (SIM) | Static button, easy to tap. Instant success. |
| NO (NÃO) | Button escapes repeatedly. User must catch it. |

---

## Visual Design

| Element       | Specification                                              |
|---------------|-----------------------------------------------------------|
| SIM button    | 3D green pill shape, slight glow, static position         |
| NÃO button    | 3D red pill shape, tilted ~5°, red glow/bloom effect      |
| Button depth  | 8px solid box-shadow offset for 3D tactile feel           |
| Press state   | Offset reduction + slight scale to simulate physical press |
| Card context  | Both buttons inside the card central area                  |

---

## Interaction Rules

| Rule                              | Description                                    |
|-----------------------------------|------------------------------------------------|
| SIM is always clickable           | No evasion, no tricks                          |
| NÃO escapes on hover/approach     | Moves to a random valid position inside card   |
| NÃO must remain inside the card   | Cannot escape off-screen or outside card bounds |
| NÃO is eventually catchable       | Must be possible to click after enough attempts |
| Touch support                     | NÃO escapes on touch approach (not just hover) |

> `pending decision`: How many times does NÃO escape before becoming catchable?  
> `pending decision`: Does NÃO slow down after N escape attempts?  
> `pending decision`: Is there a time limit for this minigame?

---

## Win/Loss Conditions

| Outcome     | Trigger                                         |
|-------------|--------------------------------------------------|
| YES path    | User clicks SIM → proceeds to next minigame     |
| NO path     | User catches NÃO → proceeds to next minigame    |

> `pending decision`: Does choosing NO here affect subsequent minigames?  
> `pending decision`: Is there a "lives" system in this minigame? (Based on UI spec: **no**, hearts only appear for minigames with life systems)

---

## Sound / Feedback

> `pending decision`: Are there sound effects on button escape?  
> `pending decision`: Is there haptic feedback on mobile?  
> `pending decision`: Any visual feedback when NÃO escapes (trail, flash, etc.)?

---

## Background

> `pending decision`: What is the dominant background color for this minigame?  
> Reference image suggests: vivid red/magenta radial gradient.

---

## Status

Partially implemented (visual refinement done in previous session).  
Mechanic details require additional decisions before completion.
