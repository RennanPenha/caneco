# 06 — MVP Scope

## 1. Visão Geral do MVP
O MVP (Minimum Viable Product) do Caneco foca na jornada completa: **Criação customizada** -> **Pagamento via Shopify** -> **Experiência Interativa do Destinatário**.

---

## 2. In Scope (O que entra)

### Fluxo do Criador (Creator Flow)
- Interface de edição sem login.
- Edição de texto da pergunta principal.
- Busca e seleção de GIF via Giphy API.
- Seleção de 3 paletas de cores pré-definidas (Preset Atmosférico).
- Geração de checkout seguro no Shopify.
- E-mail automático com link do cartão após confirmação de pagamento.

### Fluxo do Destinatário (Recipient Flow)
- Carregamento do card centrado na tela sobre fundo atmosférico.
- Sequência linear de 5 minigames assíncronos.
- Lógica de "SIM = Fácil / NÃO = Difícil".
- Tela de desfecho (Reveal) baseada no resultado final.
- Registro anônimo de interações.

### Minigames Selecionados
1. **Slippery Button**: O clássico botão que foge.
2. **Find the NO**: Busca visual em mar de opções contrárias.
3. **Rain of YES/NO**: Coleta de elementos em queda com velocidades distintas.
4. **Slide Puzzle**: Reorganização de letras/peças para formar a resposta.
5. **Narrow Path**: Teste de precisão e destreza em caminho sinuoso.

---

## 3. Out of Scope (Pós-MVP)
- Dashboard de analytics para o criador.
- Edição do cartão após o link gerado.
- Seleção manual da ordem dos minigames.
- Inclusão de novos minigames/customização de mecânicas.
- Trilhas sonoras complexas e SFX (somente visual no MVP).

---

## 4. Estrutura de Customização

| Elemento | Tipo | Flexibilidade |
|---|---|---|
| Pergunta Principal | Texto | Total (pelo criador) |
| GIF Central | Imagem | Seleção via Giphy |
| Paleta de Background | Estilo | 3 Opções fixas |
| Mecânicas | Lógica | Fixas (Asimetria YES/NO) |
| Ordem de Games | Sequência | Fixa (01 ao 05) |

---

## 5. Dependências Técnicas
- **Shopify Checkouts API**: Processamento de transações.
- **Webhook Integration**: Escuta de `orders/paid` para ativação de cards.
- **Giphy API**: Engine de busca de assets visuais.
- **UUID Generation**: Para tokens de acesso únicos e seguros.

---

## 6. Limitações Assumidas
- Sem suporte a múltiplos idiomas (MVP em PT-BR).
- Sem salvamento de rascunhos em nuvem (somente local do browser).
- Sem suporte a upload de arquivos de imagem próprios (somente Giphy).

---

## 7. Pendências de Decisão (Pending Decision)
- [ ] **Mecânica de Falha**: O card encerra se o usuário "perder" no Narrow Path ou ele é forçado ao SIM?
- [ ] **Expiração**: Quanto tempo o link do cartão permanece ativo após o pagamento?
- [ ] **Notificações**: O criador recebe um e-mail quando o destinatário finaliza o play?

