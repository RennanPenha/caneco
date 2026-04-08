# Minigame 02 — Find the NO (Encontre o NÃO)

## 1. Visão Geral
Um desafio de percepção visual onde o jogador deve encontrar a única opção "Não" em um mar de opções "Sim".

## 2. Propósito & Fantasia
- **Propósito**: Reforçar que o "Sim" é a norma e o "Não" é uma anomalia difícil de encontrar.
- **Fantasia**: "Onde está o Waldo?", mas com botões.

## 3. Lógica de Assimetria
- **SIM**: Botões verdes brilhantes, grandes e em grande quantidade (decoy).
- **NÃO**: Um único botão vermelho, pequeno ou camuflado (ex: tom de cinza ou escondido atrás de um "Sim").

## 4. Regras e Inputs
- **Input**: Clique/Touch.
- **Regra Principal**: O jogador deve encontrar o botão "Não" entre 20 botões "Sim" que se movem levemente ou piscam.
- **Penalidade**: Se clicar em um "Sim", o minigame termina com vitória para o "Sim".

## 5. Fluxo da Rodada
1. O cartão é preenchido com uma grade ou nuvem de botões.
2. A maioria diz "Sim". Um único diz "Não" em fonte menor ou cor menos saturada.
3. Os botões flutuam levemente para dificultar o foco.

## 6. Condições de Vitória/Falha
- **Vitória (Win)**: Clicar no "Não" (Leva ao próximo minigame registrando interesse no NÃO).
- **Falha (Loss)**: Clicar em qualquer "Sim" (Encerra a rodada registrando SIM).

## 7. Comportamentos
- **Padrão SIM**: Botões verdes que pulsam (scale pulse).
- **Padrão NÃO**: Botão vermelho estático e pequeno.

## 8. Feedback & UI
- **Visual**: Ao clicar no "Sim" errado, todos os outros botões desaparecem sobrando apenas o "Sim" clicado.
- **UI**: Grade Responsiva (Mobile: 3x4 / Desktop: 5x4).

## 9. Edge Cases & Pendências
- **Edge Case**: O botão "Não" ficar embaixo de um "Sim" e ser impossível de clicar. (Solução: Implementar Raycasting ou garantir Z-index/Posicionamento sem sobreposição total).
- **Pending Decision**: O "Não" deve se mover ou ficar parado? (`Decidido: Parado para ser um desafio de busca, não de reflexo`).
