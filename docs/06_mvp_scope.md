# 06 — MVP Scope (Escopo Formal)

## 1. Definição do MVP
O MVP do Caneco é uma plataforma funcional de "build-pay-play" que permite a criação de cartões interativos personalizados, processamento de pagamento via Shopify e uma experiência de minigames assimétricos para o destinatário.

---

## 2. In Scope (O que entra)

### Fluxo do Criador (Creator Flow)
- Painel de edição simples (Input de texto para a pergunta principal + Seletor de GIF via Giphy API).
- Seleção de paleta de cores (3 opções pré-definidas: Romântico, Provocativo, Minimalista).
- Preview estático ou semi-interativo do cartão.
- Redirecionamento para Checkout (Shopify).
- Landing page de sucesso pós-pagamento com cópia do link e envio por e-mail.

### Fluxo do Destinatário (Recipient Flow)
- Carregamento imediato do cartão via URL única.
- Sequência fixa de 5 minigames (detalhados abaixo).
- Lógica de assimetria central (SIM = fácil / NÃO = difícil).
- Tela de resultado final baseada na escolha acumulada ou final do usuário.
- Registro anônimo do resultado para consulta do criador.

### Minigames do MVP
1. **Slippery Button**: O botão de "Não" foge do cursor.
2. **Find the NO**: Um mar de botões "Sim" com um "Não" escondido/camuflado.
3. **Rain of YES/NO**: Elementos caindo; pegar "Sim" é trivial, pegar "Não" exige reflexo.
4. **Slide Puzzle**: Quebra-cabeça de deslizar que forma "Sim" em 2 movimentos ou "Não" em 15.
5. **Narrow Path**: Guiar um elemento por um caminho estreito para o "Não" ou largo para o "Sim".

---

## 3. Out of Scope (O que NÃO entra)
- Login/Cadastro de usuário antes da compra.
- Dashboard de gerenciamento de cartões para o criador.
- Edição do cartão após o pagamento realizado.
- Seleção/Troca da ordem dos minigames.
- Inclusão de novos minigames além dos 5 fixos.
- SFX (Efeitos Sonoros) e Música (ficará para V1.1).
- Tradução para outros idiomas (MVP apenas PT-BR).

---

## 4. Elementos Fixos vs. Configuráveis

| Elemento | Status | Detalhes |
|---|-|---|
| Pergunta Principal | **Configurável** | Texto inserido pelo criador. |
| GIF Central | **Configurável** | Escolhido pelo criador via busca Giphy. |
| Paleta de Cores | **Configurável** | 3 presets fixos. |
| Ordem dos Minigames | **Fixo** | Sempre 01 a 05. |
| Pergunta Center-Card | **Fixo** | "Bora liberar esse caneco?" (ou similar padrão). |
| Layout do Cartão | **Fixo** | Estrutura White-Card + Background Atmosférico. |

---

## 5. Dependências Técnicas e Limitações
- **Shopify**: O checkout é externo. O sistema depende de um webhook ou redirecionamento com `order_id` para ativar o cartão.
- **Giphy API**: Dependência de terceiros para busca de GIFs.
- **Armazenamento**: Persistência simples dos metadados do cartão associados a um UUID.
- **Limitação**: O cartão é de uso único ou expira após X dias após o primeiro play? (`pending decision`).

---

## 6. Pending Decisions (Bloqueadores)
- [ ] **Mecânica de Falha**: O que acontece se o jogador "perder" no Narrow Path?
- [ ] **Confirmação de Compra**: O link é gerado IMEDIATAMENTE após o checkout ou o criador precisa esperar um e-mail?
- [ ] **Post-Play**: O criador recebe um e-mail dizendo que o destinatário respondeu?

---
**Status**: Documento operacional. Não implementar funcionalidades fora desta lista sem revisão de escopo.
