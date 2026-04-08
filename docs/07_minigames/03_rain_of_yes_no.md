# Minigame 03 — Rain of YES/NO (Chuva de SIM/NÃO)

## 1. Visão Geral
Um minigame de reflexo e agilidade onde o jogador deve "capturar" a resposta desejada enquanto ela cai pela tela.

## 2. Propósito & Fantasia
- **Propósito**: Testar a coordenação motora do usuário para escolher o caminho difícil.
- **Fantasia**: Chuva de ideias/opções; o fácil cai no colo, o difícil exige esforço.

## 3. Lógica de Assimetria
- **SIM**: Bolhas grandes, lentas, em grande quantidade.
- **NÃO**: Bolhas pequenas, muito rápidas e raras.

## 4. Regras e Inputs
- **Input**: Touch/Clique sobre os elementos em queda.
- **Regra Principal**: O primeiro elemento capturado define o resultado da rodada.
- **Física**: Gravidade simulada constante.

## 5. Fluxo da Rodada
1. Começa a "chuva" de bolhas verdes escritas "Sim".
2. Após 2 segundos, um único "Não" vermelho passa em alta velocidade diagonal ou vertical.
3. O jogador tem 3 chances (3 ondas de chuva) de pegar o "Não" rápido.

## 6. Condições de Vitória/Falha
- **Vitória (NÃO)**: Clicar na bolha vermelha rápida.
- **Vitória (SIM)**: Clicar em qualquer bolha verde lenta OU deixar o tempo acabar sem pegar nada.

## 7. Comportamentos
- **Bolhas SIM**: Movimento linear simples `top -> bottom`.
- **Bolhas NÃO**: Movimento com `jitter` (vibração) e velocidade 3x maior.

## 8. Feedback & UI
- **Visual**: Efeito de "pop" (explosão de partículas) quando uma bolha é clicada.
- **UI**: Display centralizado da pergunta para manter o contexto.

## 9. Edge Cases & Pendências
- **Edge Case**: Lag no rendering dificultando a captura do "Não" rápido. (Solução: Usar Canvas API ou otimizar CSS Transitions).
- **Pending Decision**: Deve haver um sistema de vidas aqui? (`Decidido: Não. Se perder o reflexo, o "Sim" é o resultado padrão`).
