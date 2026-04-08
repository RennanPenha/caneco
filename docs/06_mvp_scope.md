# 06 — MVP Scope

## Purpose

This document defines exactly what is **in scope** and **out of scope** for the Minimum Viable Product (MVP) of Caneco.

---

## MVP Definition

The MVP is the smallest functional version of the product that allows:

1. A **creator** to build a card
2. A **creator** to pay for the card
3. A **recipient** to play the card
4. The **system** to capture the final result

---

## In Scope — MVP Features

### Creator Flow

| Feature                  | Status   | Notes                                |
|--------------------------|----------|--------------------------------------|
| Anonymous card creation  | ✅ In scope | No login required before checkout   |
| Question input           | ✅ In scope | Free-text question by the creator   |
| GIF insertion            | ✅ In scope | Creator adds a GIF to the card      |
| Color palette selection  | ✅ In scope | Creator picks a color theme         |
| Shopify checkout         | ✅ In scope | Payment via Shopify                 |
| Post-payment card generation | ✅ In scope | Card is generated after payment |
| Link delivery by email   | ✅ In scope | Creator receives the shareable link |

### Recipient Flow

| Feature                  | Status   | Notes                                |
|--------------------------|----------|--------------------------------------|
| Open card via link       | ✅ In scope | Direct access, no login             |
| View question            | ✅ In scope | Question is immediately visible     |
| Play minigame sequence   | ✅ In scope | Fixed order, 5 minigames minimum    |
| Final answer tracking    | ✅ In scope | System captures YES or NO           |

### Minigames

| # | Minigame         | Status   | Notes                                |
|---|------------------|----------|--------------------------------------|
| 1 | Slippery Button  | ✅ In scope | Documented in `07_minigames/`     |
| 2 | Find the NO      | ✅ In scope | Documented in `07_minigames/`     |
| 3 | Rain of YES/NO   | ✅ In scope | Documented in `07_minigames/`     |
| 4 | Slide Puzzle      | ✅ In scope | Documented in `07_minigames/`     |
| 5 | Narrow Path       | ✅ In scope | Documented in `07_minigames/`     |

---

## Out of Scope — NOT in MVP

| Feature                          | Status      | Notes                               |
|----------------------------------|-------------|--------------------------------------|
| User accounts / login            | ❌ Out of scope | No auth before checkout          |
| Custom minigame selection        | ❌ Out of scope | Fixed sequence only              |
| Free / demo flow                 | ❌ Out of scope | MVP is paid-only                 |
| Text-only slides between games   | ❌ Out of scope | All slides are interactive       |
| Social sharing features          | ❌ Out of scope | `pending decision` for post-MVP  |
| Creator dashboard                | ❌ Out of scope | No analytics or management UI    |
| Multiple card purchases          | ❌ Out of scope | One card per checkout            |
| Card editing after payment       | ❌ Out of scope | `pending decision`               |
| Sound effects / music            | ❌ Out of scope | `pending decision` for post-MVP  |
| Multi-language support           | ❌ Out of scope | PT-BR only                       |
| Custom domain / vanity URLs      | ❌ Out of scope |                                  |
| Analytics dashboard              | ❌ Out of scope |                                  |

---

## Minigame Order (MVP)

The fixed order for the MVP is:

```
1. Slippery Button
2. Find the NO
3. Rain of YES/NO
4. Slide Puzzle
5. Narrow Path
```

> `pending decision`: Is there a final "reveal" slide after the last minigame?  
> `pending decision`: Can additional minigames be added beyond 5 in the MVP?

---

## Pending Decisions — MVP Scope

These items need explicit decisions before implementation can proceed:

| Item | Context |
|------|---------|
| Hosting platform | Where will the production app be deployed? |
| Backend framework | What backend handles card generation and tracking? |
| Database | Where are cards, answers, and creator data stored? |
| Post-payment experience | What does the creator see after paying? |
| Post-answer experience | What does the recipient see after final answer? |
| Card preview before payment | Can the creator test the full card experience? |
| Notification to creator | Does the creator know when the card was played? |
| GIF source | Must GIFs come from Giphy/Tenor API, or can the user upload? |
| Color palette options | How many palettes? What colors? |
| Failure behavior | What happens when a recipient loses a minigame with lives? |

---

## Status

This document is the **source of truth** for MVP scope.  
Any feature not listed as "In scope" must not be implemented without explicit approval.
