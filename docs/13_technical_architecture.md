# 13 — Technical Architecture

## 1. Stack Definida do Projeto

| Camada | Tecnologia | Justificativa |
|---|---|---|
| **Frontend** | React + Vite | Performance, ecossistema e ferramentas de dev rápidas. |
| **Linguagem** | TypeScript | Tipagem estrita para evitar erros em lógicas de minigames. |
| **Estilização** | CSS Modules / Vanilla CSS | Controle total sobre a estética premium; evita o overhead de bibliotecas utilitárias. |
| **Backend** | `pending decision` (Node.js/Edge Functions sugerido) | Escalabilidade para processar webhooks e API de persistência simples. |
| **Banco de Dados** | `pending decision` (PostgreSQL/Supabase sugerido) | Persistência relacional para gerenciar estados de pedidos e cards. |

## 2. Divisão de Responsabilidades

### Front-end
- Gerenciamento de estado da criação do cartão.
- Runtime de execução dos minigames.
- Renderização do Card Interativo (Shell).
- Integração direta com Giphy API (Busca).
- Armazenamento local temporário (Drafts).

### Back-end (API)
- Persistência de `cards` e `pending_cards`.
- Processamento de Webhooks do Shopify.
- Envio de e-mails transacionais (Link do cartão).
- Registro de respostas finais (Analytics/Tracking).
- Validação de tokens de acesso únicos para o destinatário.

## 3. Estratégia de Persistência Temporária
- **Draft Mode**: Enquanto o criador edita, os dados são salvos no `localStorage`.
- **Pending Mode**: Ao clicar em "Comprar", os dados são persistidos no DB como `pending_cards` (Drafts Remotos) vinculados ao `checkout_id` do Shopify.

## 4. Integrações Externas

### Giphy API
- O Frontend realiza a busca diretamente para performance.
- Apenas o `giphy_id` e a `fixed_height_url` são persistidos para garantir carregamento consistente para o destinatário.

### Shopify
- **Checkout**: Redirecionamento para o checkout nativo do Shopify com o `pending_id` (UUID do card) anexado como metadado.
- **Webhook**: O backend escuta o evento `orders/paid`.
    - Ao receber o evento, localiza o `pending_card` via metadado.
    - Migra para a tabela `cards` e gera o link final de acesso.

## 5. Experiências Distintas

| Característica | Fluxo do Criador | Experiência do Destinatário |
|---|---|---|
| **Ambiente** | Landing Page + Editor Form | Web App Single Page (SPA) |
| **Foco** | Usabilidade, rapidez, clareza | Imersão, ludicidade, estética |
| **Interação** | Inputs, botões, preview | Touch-first, gestos, reflexo |

## 6. Premissas de Responsividade e Touch-First
- A aplicação é desenhada primariamente para mobile.
- O Card é o elemento central; em telas menores ele ocupa quase 100% da viewport, em telas maiores ele flutua com margens generosas.
- Todas as interações de minigame devem suportar Touch Events e Mouse Events paralelamente.

## 7. Riscos Técnicos do MVP
- **Race Condition**: Webhook do Shopify chegar antes da confirmação de redirecionamento no front.
- **Performance de GIFs**: GIFs pesados travando a animação dos minigames em dispositivos mobile de entrada.
- **Giphy API Quotas**: Limites de busca da API gratuita (necessário API Key válida).
