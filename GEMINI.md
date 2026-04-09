# GEMINI.md — Context & Token Optimization Rules

## 🧠 Context Mode Usage
> **MANDATORY**: Always use the `context-mode` MCP server for all operations to optimize token usage and maintain execution consistency.

---

## 🚀 Token Saving Routing
To prevent re-reading the entire project context repeatedly, follow these routing rules:

### 1. The Entry Point
- **`docs/00_project_overview.md`**: Read this ONCE at the start of a session. It contains the core product identity.

### 2. Decision Specific Routing
| Task | Target File |
|------|-------------|
| Coding / Implementation | `docs/02_agent_rules.md` |
| Visual / CSS / Design | `docs/04_art_direction.md` |
| Navigation / User Flow | `docs/05_uiux_direction.md` |
| Uncertainty / Gaps | `docs/03_context_query_protocol.md` |
| MVP Scope check | `docs/06_mvp_scope.md` |
| Minigame Logic | `docs/07_minigames/[game_name].md` |
| Creator Flow | `docs/08_creator_flow.md` |
| Recipient Journey | `docs/09_recipient_flow.md` |
| Checkout / Payments | `docs/10_checkout_architecture.md` |
| Data / Entities | `docs/11_data_model.md` |
| QA / Validation | `brain/6ea21651-93d3-4b84-9893-e9fd21c22b36/qa_manual_script.md` |
| Tracking / Events | `docs/12_tracking_and_analytics.md` |
| Technical Stack / Integrations | `docs/13_technical_architecture.md` |
| Folder Map / File Ops | `docs/14_project_structure.md` |
| Frontend Components / Routes | `docs/15_frontend_architecture.md` |
| Minigame Plugin / Runtime | `docs/16_minigame_runtime_architecture.md` |
| API / Shopify / Giphy | `docs/17_external_integrations.md` |

---

## 📏 Operational Rules for Token Efficiency

1. **Incremental Updates**: Only read files that are directly relevant to the current SUB-TASK. 
2. **Consult Gaps First**: Check `03_context_query_protocol.md` before assuming any missing logic to avoid "hallucination tokens."
3. **No Redundant Summaries**: Do not summarize documentation unless explicitly asked. The documentation is the source of truth.
4. **Context-Mode Priority**: Call `context-mode` specific tools (if available) to manage long-term project memory rather than relying on raw history.
5. **Asymmetry Rule**: Remember the core logic `YES = easy / NO = hard`. This logic is documented in `01_product_principles.md` and should be part of the base context for ALL minigame work.
6. **Implementation Phase**: All code must reside in `src/` and follow the `14_project_structure.md`.
7. **No Placeholders**: Never use placeholders for essential logic or visual assets. Generate images if needed.

---

## ⚡ Critical Constraints (MVP)
- **Sequence**: Slippery (0) -> Rain (1) -> Cups (2) -> Slide (3) -> Defense (4).
- **Persistence**: Creator flow uses LocalStorage + Persistence Middleware. Recipient flow starts with Token loading.
- **Login**: NO mandatory login in the MVP. Anonymous creation is the core.
- **Visuals**: White card + 3D buttons + Atmosphere gradient. No Tailwind.
- **Layout**: **CardShell Dominance**. Must occupy ~94vw/92vh to provide a premium massive canvas for interactions.
- **Slide Logic**: **Simultaneous Dual-Puzzle**. Round 3 must display both SIM (3x2) and NÃO (3x3) side-by-side with word-art background images.
- **Defense Logic**: Shield uses **angular smoothing (0.05s delay)**. Balls outside bounds trigger **radial fragmentation explosion**.

---

## 🚫 Anti-Pattern Rules
- ❌ **Don't** re-read all 12 docs in every turn.
- ❌ **Don't** guess mechanics; they are documented in `/docs/07_minigames/`.
- ❌ **Don't** use `cursor: none` unless specifically for a custom indicator.
- ❌ **Don't** use Tailwind CSS.

---

## Status
- **Phase**: Final Polish & QA.
- **Implementation**: 5/5 Minigames stabilized (Slippery, Rain, Cups, Slide, Defense).
- **Stack**: React, Vite, TS, Zustand, Supabase, CSS Modules.
- **Next**: Integration with Backend/Tokens and Checkout.
