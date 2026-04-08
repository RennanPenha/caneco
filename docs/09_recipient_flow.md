# 09 — Recipient Flow (Fluxo do Destinatário)

## 1. Objetivo
Proporcionar uma experiência lúdica, provocativa e inesquecível que termine na captura de uma resposta sincera (ou forçada pela diversão).

## 2. Etapas da Experiência

### ETAPA A: O "Hook" (Abertura)
1. O destinatário abre o link recebido.
2. O cartão aparece no centro da tela com uma animação de "fade-in + float".
3. A pergunta do criador e o GIF aparecem imediatamente.

### ETAPA B: A Jornada (Minigames)
1. Os minigames ocorrem na ordem fixa: 01 → 02 → 03 → 04 → 05.
2. Cada minigame dura entre 15 e 45 segundos.
3. Se o destinatário escolher SIM em qualquer etapa, o próximo minigame carrega.
4. Se o destinatário persistir no NÃO, os minigames ficam visualmente mais "intensos" (cores mais vibrantes, maior dificuldade).

### ETAPA C: O Desfecho (Final Answer)
- Após o 5º minigame, o sistema calcula o resultado final.
- `pending decision`: Qual a fórmula exata do "Answer Score"? A vitória em um único minigame define tudo, ou é uma média ponderada?
- O link para a tela final de resultado é gerado.

### ETAPA D: A Celebração/Revelação
1. Uma tela final aparece cobrindo o cartão.
2. Se SIM: Confetes, mensagem festiva e o GIF escolhido pelo criador em tela cheia.
3. Se NÃO: Mensagem bem-humorada ("Caramba, você é difícil hein?") e opção de fechar.

## 3. Condições de Fim
- O card é considerado "Finalizado" apenas após a tela de Celebração.
- O resultado é enviado ao servidor via beacon ou fetch.

## 4. Captura de Resultado
- O sistema registra o `final_answer` e o `path_taken` (lista de respostas por minigame).
