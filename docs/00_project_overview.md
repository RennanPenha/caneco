# 00 — Project Overview

## Product Name

**Caneco**

## What Is Caneco

Caneco is a web platform that allows a user (the **creator**) to build and purchase a personalized, interactive card experience built around simple gamified minigames. The card is then sent to a **recipient**, who plays through the minigames to reveal a final answer.

The product is **not** a generic question app, a quiz platform, or a standard greeting card service.  
It is a **gamified interactive card experience** with a clear emotional arc.

---

## Core Idea

The recipient receives a playful interactive card based on a provocative question.  
The experience is structured so that:

- **Saying YES (SIM)** is the easier, shorter, smoother path.
- **Insisting on NO (NÃO)** is harder, more demanding, requires more effort.
- The final answer emerges through **playful interaction**, not passive input.

This asymmetry is the **core mechanic** of the entire product.  
It must be preserved in every minigame, every UI decision, and every flow.

---

## Product Structure

The product operates in **two separate layers**:

### 1. Creator Flow
The creator builds the card:
- Writes a question
- Inserts a GIF
- Selects a color palette
- Proceeds to checkout (Shopify)
- Receives a shareable link after payment

### 2. Recipient Play Experience
The recipient opens the link and plays through the interactive card:
- Sees the question
- Plays a sequence of minigames
- Each minigame reinforces the YES/NO asymmetry
- A final outcome is captured and tracked

---

## Core Emotional Tone

| Attribute             | Description                                       |
|-----------------------|---------------------------------------------------|
| Playful provocation   | The question is teasing, fun, provocative          |
| Humorous friction     | Saying NO should feel funny-hard, not frustrating  |
| Light emotional tension | There's gentle pressure without real stakes       |
| Premium but fun       | It looks polished, not cheap or childish           |

---

## Main Product Logic

> **YES = easy path**  
> **NO = difficult path**

This is the single most important rule in the product.  
Every design, UX, and game mechanic decision must respect this asymmetry.

---

## Success Condition

A valid MVP must allow:

1. The **creator** to build a card (question + GIF + palette)
2. The **creator** to pay via Shopify checkout
3. The **recipient** to receive a link and play through the card
4. The **system** to capture the final answer (YES or NO)

---

## Technology Context

| Layer        | Technology                |
|-------------|---------------------------|
| Frontend    | React (Vite)              |
| Styling     | CSS Modules + CSS Variables |
| Typography  | Google Fonts (Nunito)      |
| Payment     | Shopify Checkout           |
| Hosting     | `pending decision`         |
| Backend     | `pending decision`         |
| Database    | `pending decision`         |

---

## Language

- **UI language**: Portuguese (pt-BR)
- **Code comments**: English
- **Documentation**: Portuguese or English (to be standardized — `pending decision`)

---

## Status

This document represents the **source of truth** for the project scope and identity.  
Any implementation must be consistent with what is described here.  
If this document does not cover a topic, the topic must be treated as a **pending decision**, not assumed.
