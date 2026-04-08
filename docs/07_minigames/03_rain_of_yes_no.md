# Minigame 03 — Rain of YES/NO

## 1. Visão Geral
Desafio de reação e precisão. Bolhas de SIM e NÃO caem pela tela em velocidades diferentes.

## 2. Propósito & Fantasia
- **Propósito**: Transformar a escolha em um ato de "pegar" a oportunidade certa rapidamente.
- **Fantasia**: Catch/Harvest (pegando o que cai do céu).

## 3. Lógica de Assimetria
- **SIM (Fácil)**: Bolhas grandes, lentas, em maior volume.
- **NÃO (Difícil)**: Bolhas pequenas, muito velozes, raras.

## 4. Regra Principal
Capturar a bolha desejada antes que ela saia da área do card.

## 5. Inputs do Jogador
- Touch (Tap) ou Mouse (Click).

## 6. Fluxo da Rodada
1. Elementos começam a cair em fluxos randômicos.
2. O jogador deve mirar na resposta desejada.
3. O primeiro clique válido encerra a rodada.

## 7. Condição de Vitória (Next Slide)
- Capturar QUALQUER bolha (cada uma gera seu respectivo resultado).

## 8. Condição de Falha
- Nenhuma falha (se nada for pego em X segundos, avança como SIM — `pending decision`).

## 9. Comportamentos
- **SIM**: Movimento linear simples, fácil de prever.
- **NÃO**: Movimento acelerado, talvez com trajetórias diagonais.

## 10. Feedback Visual e Sonoro
- **Visual**: Efeito de "estouro" de bolha; trilha visual no NÃO.
- **Sonoro**: `pending decision`.

## 11. Elementos de UI
- Área de queda delimitada pelo card.
- Pergunta centralizada em background fixo.

## 12. Edge Cases
- Muitos elementos na tela causando perda de performance.
- Elemento NÃO nascer exatamente em cima do cursor do usuário.

## 13. Dependências Técnicas
- Sistema de partículas/spawn em loop.
- Cálculo de colisão por coordenada.

## 14. Pontos Pendentes (Pending Decision)
- [ ] Qual a velocidade de queda ideal para o NÃO ser "desafiador mas possível"?
- [ ] O que acontece se o usuário não clicar em nada? (Auto-SIM?)
