# 05 — UI/UX Direction

## Purpose

This document defines the user experience structure for both the creator and recipient flows.  
It must be consulted before designing any screen, component, or interaction.

---

## UX Philosophy

The experience must feel:
- **Intuitive** — no learning curve
- **Playful** — rewarding and surprising
- **Premium** — polished and intentional

---

## Global Recipient Card Structure

Inside the interactive card, the layout follows a consistent structure across all minigame slides:

### 1. Top Area

| Element          | Behavior                                                |
|------------------|--------------------------------------------------------|
| Question text    | Centered, always visible, bold, steel-blue             |
| Lives/hearts     | Only visible when the active minigame uses a life system |
| Volume button    | Always visible, top-right corner                       |

### 2. Central Area

| Element          | Behavior                                                |
|------------------|--------------------------------------------------------|
| Active minigame  | The main interactive content                            |
| Focal point      | Clear visual focus — no clutter                        |
| Spacing          | Generous, breathable                                    |

### 3. Bottom Area

| Element          | Behavior                                                |
|------------------|--------------------------------------------------------|
| Minigame name    | Discreet label, bottom-left                             |
| Progress dots    | Center bottom, indicating card progression              |
| Help button (?)  | Bottom-right, always available                          |

### Layout Rule

> The question **"Bora liberar esse caneco?"** (or the creator's custom question) remains **centered and visible in all slides**.

---

## Removed Elements

| Element          | Status                                                  |
|------------------|--------------------------------------------------------|
| "Etapa" text     | **Removed** — no longer used                           |
| Static text slides between minigames | **Not in MVP** — all slides are interactive |

---

## Creator Flow UX

The creator experience follows this sequence:

```
Write question → Insert GIF → Select color palette → Preview → Checkout → Receive link
```

### Creator UX Rules

| Rule                                  | Rationale                              |
|---------------------------------------|----------------------------------------|
| Build first, pay later                | Reduce friction, build commitment first |
| No login required before checkout     | Minimize barriers                      |
| Creator does not select minigames     | Fixed order in MVP                     |
| Creator receives link via email       | Post-payment delivery                  |

> `pending decision`: Can the creator preview the full card experience before paying?  
> `pending decision`: What does the creator see after payment? Confirmation page? Email only?  
> `pending decision`: Can the creator edit the card after payment?

---

## Recipient Flow UX

The recipient experience follows this sequence:

```
Open link → See question → Play minigame 1 → Play minigame 2 → ... → Final answer
```

### Recipient UX Rules

| Rule                                      | Description                                    |
|-------------------------------------------|------------------------------------------------|
| Opens the card immediately                | No landing page, no onboarding wall            |
| Question is immediately visible           | First thing the recipient reads                |
| YES is always easier                      | Shorter, cleaner, fewer steps                  |
| NO is always harder                       | More effort, more friction, more demands       |
| Final outcome is clear                    | Recipient knows what their answer was          |

> `pending decision`: What does the recipient see after the final answer?  
> `pending decision`: Is there a "share result" feature?  
> `pending decision`: Does the creator receive a notification when the card is played?

---

## Minigame UX Rules

| Rule                                           | Description                                    |
|------------------------------------------------|------------------------------------------------|
| Each minigame communicates its challenge fast   | Visual clarity > text instructions             |
| Do not overload the screen with instructions    | Keep it clean                                  |
| Instructions are available via help button (?)  | On-demand, not in-your-face                    |
| Must work on desktop and mobile                | Responsive is mandatory                        |
| Session is short                               | 2–5 minutes total for all minigames            |

---

## Help Button Behavior

| Property    | Specification                                        |
|-------------|------------------------------------------------------|
| Position    | Bottom-right of card                                  |
| Icon        | "?" in a circle                                       |
| Behavior    | Opens a brief overlay/modal with minigame instructions |
| Availability| Always present in every minigame slide                |

> `pending decision`: What is the exact visual design of the help modal?  
> `pending decision`: Does the help modal pause the minigame?

---

## Progress Dots

| Property    | Specification                                        |
|-------------|------------------------------------------------------|
| Position    | Center bottom of card                                 |
| Count       | One dot per minigame                                  |
| Active state| Filled/highlighted dot for the current minigame       |
| Past state  | Filled/colored dot for completed minigames            |
| Future state| Grey/outline dot for upcoming minigames               |

> `pending decision`: Exact dot colors and visual style.  
> `pending decision`: Does tapping a completed dot allow revisiting a minigame?

---

## Responsive Behavior

| Breakpoint   | Behavior                                             |
|-------------|------------------------------------------------------|
| Desktop     | Card centered, generous margins, full experience     |
| Tablet      | Card fills most of the viewport width                 |
| Mobile      | Card fills the screen, minimal margins               |
| Touch       | All interactions must support touch input             |

> `pending decision`: Exact breakpoints and sizing rules.

---

## Status

This document is the **source of truth** for UI/UX decisions.  
Any implementation must be consistent with these rules.  
Unresolved items are marked as `pending decision` and must not be assumed.
