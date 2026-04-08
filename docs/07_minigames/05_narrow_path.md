# Minigame 05 — Narrow Path (Caminho Estreito)

## 1. Visão Geral
O desafio final de destreza. Um labirinto de linha única onde um erro leva ao início ou ao caminho mais fácil.

## 2. Propósito & Fantasia
- **Propósito**: A prova definitiva de intenção. Para dizer "NÃO", você deve ser extremamente preciso e persistente.
- **Fantasia**: Passar a linha pela agulha. Concentração absoluta.

## 3. Lógica de Assimetria
- **Caminho SIM**: Uma estrada larga, reta e curta.
- **Caminho NÃO**: Um labirinto sinuoso, extremamente estreito e longo.

## 4. Regras e Inputs
- **Input**: Drag progressivo (manter o dedo/mouse pressionado e seguir o caminho).
- **Regra Principal**: Se o cursor encostar na "parede" (fora do caminho), ele volta ao checkpoint anterior.
- **Checkpoints**: O caminho SIM não tem checkpoints (não precisa). O caminho NÃO tem 3 checkpoints.

## 5. Fluxo da Rodada
1. O jogador vê um ponto de partida (START) e dois pontos de chegada (SIM e NÃO).
2. Para o SIM, basta arrastar 50px para a esquerda.
3. Para o NÃO, o jogador deve percorrer uma trilha de 300px cheia de curvas.

## 6. Condições de Vitória/Falha
- **Vitória (NÃO)**: Completar o percurso sinuoso sem sair das bordas.
- **Vitória (SIM)**: Completar o percurso curto OU desistir do percurso longo após 3 falhas.

## 7. Comportamentos
- **Paredes**: Se o mouse sair do `path`, o elemento volta para a posição do último checkpoint com um efeito de "mola".

## 8. Feedback & UI
- **Visual**: A trilha vai ficando vermelha conforme o jogador avança para o NÃO. O SIM brilha em verde suave.
- **UI**: Mensagem discreta "Falta pouco..." quando o jogador passa do último checkpoint do NÃO.

## 9. Edge Cases & Pendências
- **Edge Case**: Diferença de sensibilidade entre mouse e touch. (Solução: Calcular a largura do caminho em `%` da largura do cartão ou `vw/vh` para garantir jogabilidade em qualquer tela).
- **Pending Decision**: Deve haver um limite de tempo total para o card? (`Decidido: Não, mas este minigame é o último e deve ter o maior peso emocional`).
