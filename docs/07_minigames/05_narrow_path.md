# Minigame 05 — Narrow Path

## 1. Visão Geral
O desafio final. Um labirinto de linha única (estilo "wire buzz game").

## 2. Propósito & Fantasia
- **Propósito**: Último teste de destreza; chegar ao NÃO é um feito de concentração.
- **Fantasia**: Steady hand (concentração e precisão).

## 3. Lógica de Assimetria
- **SIM (Fácil)**: Caminho reto, largo e curto.
- **NÃO (Difícil)**: Caminho sinuoso, extremamente estreito e longo.

## 4. Regra Principal
Guiar o pointer/dedo até o final do caminho sem encostar nas "bordas" (walls).

## 5. Inputs do Jogador
- Mouse (Drag constante)
- Touch (Tap and Follow)

## 6. Fluxo da Rodada
1. O ponto de partida está no centro.
2. O usuário deve escolher qual caminho percorrer.
3. Encostar na borda ativa o comportamento de falha.

## 7. Condição de Vitória (Next Slide)
- Alcançar o final de qualquer um dos caminhos.

## 8. Condição de Falha
- Encostar na borda reseta para o checkpoint mais próximo (`pending decision`).

## 9. Comportamentos
- **SIM**: Sem atrito, percurso rápido.
- **NÃO**: Exige movimentos milimétricos.

## 10. Feedback Visual e Sonoro
- **Visual**: Vibração da tela ao encostar na borda; brilho pulsante no final do caminho.
- **Sonoro**: `pending decision`.

## 11. Elementos de UI
- Caminhos desenhados no canvas do card.
- Cursor/Ponto do jogador em alta visibilidade.

## 12. Edge Cases
- Dedo do usuário tapando o próprio cursor no mobile.

## 13. Dependências Técnicas
- Path detection/Collision system.

## 14. Pontos Pendentes (Pending Decision)
- [ ] Se o usuário falhar X vezes no caminho do NÃO, o jogo o força para o SIM?
- [ ] Existem "vidas" ou o reset é infinito?
