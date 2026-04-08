# 16 — Minigame Runtime Architecture

## 1. O Conceito de Runtime
O Runtime é o "motor" que orquestra a transição, estado e comunicação entre os minigames dentro do CardShell. Ele garante que o jogo flua sem que os games individuais saibam muito sobre a infraestrutura global.

---

## 2. Interface de Plug-in (The Contract)
Cada minigame deve seguir uma assinatura de interface estrita:

```typescript
interface MinigameProps {
  onSim: () => void;      // Chamado quando o usuário escolhe o caminho fácil
  onNao: () => void;      // Chamado quando o usuário escolhe o caminho difícil
  theme: VisualTheme;     // Paleta de cores injetada
  difficulty: number;     // 1 a 5 (baseado no progresso)
}
```

---

## 3. Fluxo Decisório: SIM vs NÃO
- **SIM**: Dispara animação de conclusão positiva -> Notifica o Runtime -> Runtime transiciona para o próximo minigame.
- **NÃO**: Dispara comportamento de "fricção" (fuga, busca, puzzle) -> Se bem sucedido, notifica o Runtime.

**A Regra Global**: Independente da escolha (SIM ou NÃO), o destinatário sempre avança para o próximo estágio no MVP. A diferença é apenas a "captura" da intenção para o resultado final.

---

## 4. UI Compartilhada vs UI Específica

### Compartilhado (HUD do Card)
- **Pergunta Principal**: Renderizada pelo CardShell acima do minigame.
- **Progress Dots**: Atualizados automaticamente pelo Runtime à medida que o estágio muda.
- **Help/Volume**: Acionam funções estandardizadas no Shell.

### Específico (O Canvas do Minigame)
- A área central de interação.
- Lógica de colisão, animações e controles (Drag/Tap).

---

## 5. Padronização de Vida e Tentativas
Se um minigame usar vidas:
- O Runtime fornece o estado `lives`.
- Quando `lives === 0`, o Runtime decide o comportamento de falha (Ex: Reset do game ou Force SIM).
- `pending decision`: O comportamento de falha global é reset ou progresso forçado?

---

## 6. Transições e Animações
- Usamos transições de CSS ou bibliotecas leves (Framer Motion ou GSAP sugerido) para fazer o "Cross-Fade" entre os games dentro do cartão.
- Enquanto o conteúdo do cartão muda, o background (Atmosfera) faz um `linear-gradient swap` suave.
