# Minigame 02 — Find the NO

## 1. Visão Geral
Desafio de busca visual. Um campo repleto de botões "Sim" com apenas um "Não" oculto.

## 2. Propósito & Fantasia
- **Propósito**: Demonstrar que o "Não" é uma anomalia camuflada entre o consenso do "Sim".
- **Fantasia**: Visual search (Onde está o Waldo?).

## 3. Lógica de Assimetria
- **SIM (Fácil)**: Presente em toda parte, cores vibrantes, fácil de clicar.
- **NÃO (Difícil)**: Único, pequeno, camuflado ou com visibilidade reduzida.

## 4. Regra Principal
O jogador deve localizar e clicar no botão NÃO específico no meio de dezenas de botões SIM.

## 5. Inputs do Jogador
- Mouse (Click)
- Touch (Tap)

## 6. Fluxo da Rodada
1. O card é preenchido com uma nuvem ou grid de botões SIM.
2. Os botões oscilam ou piscam para criar ruído visual.
3. O jogador busca o NÃO.

## 7. Condição de Vitória (Next Slide)
- Clicar no botão NÃO.

## 8. Condição de Falha
- Clicar em qualquer botão SIM (Gera vitória forçada do SIM).

## 9. Comportamentos
- **SIM**: Botões decoy que, se clicados, encerram a rodada como SIM.
- **NÃO**: Botão único que avança a rodada como NÃO.

## 10. Feedback Visual e Sonoro
- **Visual**: Splash de cor verde no clique errado; foco dramático no clique certo.
- **Sonoro**: `pending decision`.

## 11. Elementos de UI
- Grade/Nuvem de botões.
- Progress bar discreta (opcional).

## 12. Edge Cases
- O NÃO nascer embaixo de um SIM.
- Escala de botões muito pequena para mobile/touch.

## 13. Dependências Técnicas
- Algoritmo de spawn sem sobreposição absoluta.

## 14. Pontos Pendentes (Pending Decision)
- [ ] O NÃO deve ser visualmente idêntico ao SIM (ex: só o texto muda) ou ter cor diferente?
- [ ] O campo de botões se move ou é estático?

