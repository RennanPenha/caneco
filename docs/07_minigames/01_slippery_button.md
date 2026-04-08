# Minigame 01 — Slippery Button (Botão Escorregadio)

## 1. Visão Geral
O minigame de abertura que estabelece imediatamente a regra do universo Caneco: o "Não" é difícil e o "Sim" é o caminho da menor resistência.

## 2. Propósito & Fantasia
- **Propósito**: Introduzir a assimetria YES/NO sem palavras, apenas através da interação.
- **Fantasia**: A sensação de tentar pegar algo que tem vontade própria e foge, gerando uma leve frustração cômica.

## 3. Lógica de Assimetria
- **SIM**: Um botão estático, grande, atraente e fácil de clicar.
- **NÃO**: Um botão que detecta a proximidade do cursor ou dedo e se desloca para uma nova posição aleatória.

## 4. Regras e Inputs
- **Input**: Mouse (Hover/Click) ou Touch (TouchStart/DPI proximity).
- **Regra Principal**: O botão de "Não" deve fugir 3 vezes antes de permitir ser clicado.
- **Dificuldade Progressiva**: A cada fuga, o botão pode se mover mais rápido ou para mais longe.

## 5. Fluxo da Rodada
1. O cartão carrega com o SIM e o NÃO centralizados.
2. O jogador tenta interagir.
3. Se hover no SIM → Botão brilha levemente.
4. Se hover no NÃO → Botão "pula" para um canto aleatório do cartão.
5. Após 3 pulos bem-sucedidos do botão, ele para de fugir (fica "cansado").

## 6. Condições de Vitória/Falha
- **Vitória (Win)**: Clicar em qualquer um dos botões. Ambos levam ao próximo minigame, mas o resultado é registrado internamente.
- **Falha (Loss)**: Não há condição de falha técnica (impossível perder), apenas desistência do usuário.

## 7. Comportamentos
- **Botão SIM**: Estilo 3D Verde, centralizado à esquerda. Reação de clique física (scale down).
- **Botão NÃO**: Estilo 3D Vermelho, inclinado 5°. Reação de fuga: animação de "slide" rápido com easing `power4.out`.

## 8. Feedback & UI
- **Visual**: Partículas leves na posição de onde o botão saiu. Bloom vermelho intenso no botão NÃO.
- **Sonoro** (Post-MVP): Som de "woosh" na fuga e "click" seco no acerto.
- **UI**: Labels "Sim" e "Não" em branco, fonte Nunito bold.

## 9. Edge Cases & Pendências
- **Edge Case**: Botão fugir para fora dos limites do cartão no mobile. (Solução: O cálculo de posição deve considerar o padding interno do container).
- **Pending Decision**: O botão deve fugir infinitas vezes ou ter um limite (3-5 vezes) para não frustrar o usuário? (`Definido: 3 vezes para o MVP`).
