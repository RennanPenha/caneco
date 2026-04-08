# 15 — Frontend Architecture

## 1. Visão Geral
O Frontend é construído como uma aplicação SPA (Single Page Application) focada em dois estados de espírito do usuário: **Eficiência (Criador)** e **Imersão (Destinatário)**.

---

## 2. Rotas Principais

| Rota | Descrição |
|---|---|
| `/` | Landing page institucional e CTA para criação. |
| `/create` | Editor dinâmico onde o cartão é configurado. |
| `/order/*` | Status do checkout, confirmação e link final. |
| `/play/:token` | **Recipient Runtime**: Onde o cartão "abre" e os minigames rodam. |

---

## 3. O Card como Container Central
Na experiência do destinatário, o **CardShell** é o componente `top-level`.
- Ele gerencia a **moldura visual** (texture, shadow, rounded corners).
- Ele contém a **pergunta fixa** no topo e o **HUD** (ajuda, volume, progresso) na base.
- Ele atua como um `slot` dinâmico para os minigames.

---

## 4. Gerenciamento de Estado

### Criador (Local & Volátil)
- Estado concentrado em um Contexto de Edição (`CreatorContext`).
- Sincronização automática com `localStorage` para evitar perda de progresso por refresh.

### Destinatário (Imutável & Remoto)
- Os dados do cartão (Pergunta, GIF, Tema) são buscados uma única vez no `Play` mount.
- O estado de progresso dos minigames (`gameState`) é mantido no `RuntimeContext`.

---

## 5. Arquitetura de Minigames (Shell Pattern)
Para evitar duplicação de UI:
1. Definimos um **Minigame Layout** padrão.
2. Cada minigame recebe via Props: `onWin`, `onFail`, `config` (dificuldade/tema).
3. O `Runtime` decide quando desmontar o minigame atual e montar o próximo, disparando as transições de visual de fundo.

---

## 6. Consistência Visual
- **CSS Variables**: As cores do "Atmosfera" (Background) são injetadas em variáveis CSS root.
- **Theme Provider**: O cartão (sempre branco) usa as variáveis para adaptar glows e partículas sutis.

---

## 7. Premissas de Código
- **Functional Components**: Somente React Hooks.
- **CSS Modules**: Escopo local de estilos por componente.
- **Types**: Tipagem obrigatória para metadados de GIFs e configurações de minigame.
