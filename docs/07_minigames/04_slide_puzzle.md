# Minigame 04 — Slide Puzzle (Quebra-cabeça deslizante)

## 1. Visão Geral
Um desafio intelectual e logístico onde o jogador organiza peças para formar sua resposta.

## 2. Propósito & Fantasia
- **Propósito**: Mostrar que construir o "Sim" é intuitivo, enquanto o "Não" exige planejamento e esforço deliberado.
- **Fantasia**: Organizar pensamentos/blocos.

## 3. Lógica de Assimetria
- **SIM**: O puzzle já vem quase resolvido (precisa de apenas 1 ou 2 movimentos).
- **NÃO**: O puzzle vem embaralhado de forma complexa (precisa de 10+ movimentos).

## 4. Regras e Inputs
- **Input**: Swipe (Touch) ou Drag (Mouse) das peças.
- **Regra Principal**: Apenas peças adjacentes ao espaço vazio podem ser movidas.
- **Configuração**: Grid 3x3 (8 peças + 1 vazio).

## 5. Fluxo da Rodada
1. O puzzle aparece com as letras S, I, M e N, Ã, O espalhadas em uma grid.
2. A palavra "SIM" já está visualmente próxima de se completar na primeira linha.
3. Para formar "NÃO", o jogador precisa mover peças que estão longe.

## 6. Condições de Vitória/Falha
- **Vitória**: Formar a palavra SIM (vitória fácil) ou NÃO (vitória difícil).
- **Falha**: Desistência (Leva ao próximo minigame com resultado SIM por padrão após 30 segundos).

## 7. Comportamentos
- **Peças**: Sombra suave, bordas arredondadas, letras em destaque.
- **Animação**: Peças deslizam suavemente com `transition: transform 0.2s`.

## 8. Feedback & UI
- **Visual**: Peças brilham quando estão na posição correta.
- **UI**: Botão de "Socorro" (Help) que mostra a imagem do que deve ser formado.

## 9. Edge Cases & Pendências
- **Edge Case**: Gerar uma configuração de puzzle que seja impossível de resolver. (Solução: O puzzle deve ser gerado a partir do estado resolvido e "desfeito" por código para garantir resolubilidade).
- **Pending Decision**: O tempo de 30 segundos é muito curto? (`Decidido: 30s é ideal para manter a experiência dinâmica`).
