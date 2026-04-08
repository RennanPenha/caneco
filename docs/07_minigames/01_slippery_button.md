# Minigame 01 — Slippery Button

## 1. Visão Geral
O minigame inicial. Introduz a assimetria central: o "Sim" é estático e fácil, o "Não" foge do jogador.

## 2. Propósito & Fantasia
- **Propósito**: Estabelecer a regra de "Não = Difícil" de forma humorística.
- **Fantasia**: Tentar clicar em algo que tem "vontade própria".

## 3. Lógica de Assimetria
- **SIM (Fácil)**: Botão estático, centralizado, pronto para o clique.
- **NÃO (Difícil)**: Botão que detecta proximidade e se move para uma posição aleatória.

## 4. Regra Principal
O botão NÃO deve fugir do cursor/toque quando o usuário tenta interagir.

## 5. Inputs do Jogador
- Mouse (Hover/Click)
- Touch (Tap/Proximity)

## 6. Fluxo da Rodada
1. Card carrega com os dois botões.
2. O usuário tenta acertar o NÃO.
3. O botão NÃO pula para uma nova coordenada dentro dos limites do card.
4. Após X interações bem-sucedidas (`pending decision`), o NÃO se torna clicável.

## 7. Condição de Vitória (Next Slide)
- Clicar no SIM ou no NÃO (após o comportamento de fuga).

## 8. Condição de Falha
- Nenhuma falha técnica; apenas desistência por tempo ou cansaço.

## 9. Comportamentos
- **SIM**: Brilha suavemente no hover; animação de clique 3D.
- **NÃO**: Foge com animação de `slide` rápido; inclinado (tilted) para sugerir instabilidade.

## 10. Feedback Visual e Sonoro
- **Visual**: Partículas no ponto de origem da fuga; glow vermelho intenso no NÃO.
- **Sonoro**: `pending decision`.

## 11. Elementos de UI
- Botão SIM (Verde)
- Botão NÃO (Vermelho, 5° tilt)
- Pergunta principal no topo.

## 12. Edge Cases
- Botão pular para cima de elementos de UI (ajuda, volume).
- Loop infinito de fuga frustrando o usuário.

## 13. Dependências Técnicas
- Engine de colisão/proximidade simples.
- Gerador de coordenadas aleatórias com restrição de área.

## 14. Pontos Pendentes (Pending Decision)
- [ ] Quantos "pulos" o NÃO dá antes de ser capturado?
- [ ] O botão reseta a posição se o mouse sair do card?

