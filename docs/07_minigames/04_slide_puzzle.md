# Minigame 04 — Slide Puzzle

## 1. Visão Geral
Um quebra-cabeça de deslizar letras para formar a palavra de resposta.

## 2. Propósito & Fantasia
- **Propósito**: Mostrar que o "Não" exige reconstrução lógica, enquanto o "Sim" está quase pronto.
- **Fantasia**: Organização/Ordem.

## 3. Lógica de Assimetria
- **SIM (Fácil)**: Grid quase completa (ex: 1 ou 2 movimentos para resolver).
- **NÃO (Difícil)**: Grid embaralhada de forma complexa.

## 4. Regra Principal
Deslizar as peças adjacentes ao espaço vazio para formar a palavra SIM ou NÃO.

## 5. Inputs do Jogador
- Mouse (Drag/Click)
- Touch (Swipe)

## 6. Fluxo da Rodada
1. O puzzle surge com peças de letras (S, I, M, N, Ã, O).
2. O usuário escolhe qual palavra quer formar.
3. Movimentar o SIM deve ser instantâneo; movimentar o NÃO deve ser trabalhoso.

## 7. Condição de Vitória (Next Slide)
- Completar a formação de uma das duas palavras.

## 8. Condição de Falha
- Tempo esgotado (`pending decision`).

## 9. Comportamentos
- **Peças**: Deslizam com easing elástico; encaixam magneticamente na grid.

## 10. Feedback Visual e Sonoro
- **Visual**: Brilho da letra ao entrar no slot correto.
- **Sonoro**: `pending decision`.

## 11. Elementos de UI
- A grid do puzzle centralizada.
- Botão "Auto-resolve" para o SIM (opcional).

## 12. Edge Cases
- Gerar um estado insolúvel.

## 13. Dependências Técnicas
- Lógica de Sliding Puzzle (solvability algorithm).

## 14. Pontos Pendentes (Pending Decision)
- [ ] Tamanho exato da grid (3x3?).
- [ ] O que acontece se o usuário resolver o NÃO mas quiser mudar para o SIM na mesma rodada?
