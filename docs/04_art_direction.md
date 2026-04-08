# 04 — Art Direction

## Purpose

This document defines the visual identity and art direction for Caneco.  
It must be consulted before making any visual decision — from color choices to layout composition.

---

## Visual Identity

The product should feel:

| Attribute           | Description                                              |
|---------------------|----------------------------------------------------------|
| Premium             | Polished, refined, high-quality finish                    |
| Playful             | Fun, light, engaging — not corporate                     |
| Clean               | Generous spacing, clear hierarchy, no visual noise        |
| Slightly provocative | A wink, a dare, a nudge — not aggressive                |
| Visually memorable   | The card should leave an impression                      |

---

## Main Composition Rule

> **The interactive card is always the visual center.**

The background supports the card and creates atmosphere, but must **never compete** with it.  
The card is the product. Everything else is staging.

---

## Card Design

| Property       | Specification                                              |
|----------------|-----------------------------------------------------------|
| Color          | White                                                      |
| Shape          | Rounded corners (large radius, ~42px)                      |
| Shadow         | Multi-layered soft shadow for depth and floating feel       |
| Texture        | Subtle paper / lightly crumpled paper texture               |
| Spacing        | Generous internal padding — "breathing room"               |
| Appearance     | Polished web-product feel, not a flat div                   |

### Reference

The card should feel like a **physical premium card floating over a vivid stage**.  
It is not a modal, a dialog, or a container — it is the **object the user interacts with**.

---

## Background Design

| Property         | Specification                                            |
|------------------|----------------------------------------------------------|
| Color            | One dominant color per slide (minigame)                   |
| Palette          | Vivid but controlled — saturated without being garish     |
| Effects          | Soft particles, light blooms, atmospheric glow            |
| Depth            | Layered depth using gradients and overlays                |
| Noise            | Minimal — no cluttered or busy patterns                   |
| Implementation   | Radial gradients + CSS overlays + subtle particle effects |

### Background per Minigame

Each minigame slide may use a different dominant background color.  
The transition between backgrounds should feel cohesive, not jarring.

> `pending decision`: Exact color palette per minigame is not yet defined.

---

## Typography

| Element          | Rule                                                     |
|------------------|----------------------------------------------------------|
| Question title   | Playful, expressive, readable — centered on the card     |
| Font family      | Nunito (Google Fonts) — rounded, warm, premium feel       |
| Font weight      | Bold for titles, regular for supporting text              |
| Supporting text   | Discreet, legible, secondary hierarchy                   |
| Avoid            | Overly childish fonts (Comic Sans, bubbly scripts)       |
| Avoid            | Harsh futuristic typography (sharp edges, tech-heavy)     |

### Question Text

- Color: Steel blue (`#2c3e6b` or similar — dark, readable, elegant)
- Position: Centered, top area of the card
- Must be visible in all minigame slides

---

## Color Logic

| Element          | Rule                                                     |
|------------------|----------------------------------------------------------|
| Card             | Always white                                              |
| Background       | Vivid dominant color, changes per minigame                |
| YES button       | Green (3D pill, gradient, glow)                           |
| NO button        | Red (3D pill, gradient, glow, tilted)                     |
| Contrast         | Always ensure text and UI remain readable                 |
| Consistency      | Visual language must be consistent across all minigames   |

---

## Visual Anti-Patterns

The product must **NOT** feel like:

| Anti-Pattern                 | Why                                                    |
|-----------------------------|--------------------------------------------------------|
| Childish                     | Undermines premium positioning                         |
| Cheap mobile game            | Destroys trust and perceived value                     |
| Generic SaaS dashboard       | Kills the playful emotional tone                       |
| Dark fantasy / gothic        | Wrong emotional register                               |
| Overly minimalist            | Loses the charm and playfulness that defines the product |

---

## Reference Image

The following image represents the **target visual direction** for the recipient card experience:

- White card with paper texture, floating over a vivid red/magenta atmospheric background
- Question centered at the top in bold steel-blue text
- 3D green "Sim" button and 3D red tilted "Não" button
- Volume icon, progress dots, minigame label, and help button at the card edges
- Subtle glowing particles in the background

> This image is the **canonical visual reference** for the MVP recipient flow.

---

## Status

This document is the **source of truth** for visual direction.  
Any visual implementation must be consistent with these guidelines.  
If a specific visual decision is not covered here, it must be treated as `pending decision`.
