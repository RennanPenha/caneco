# 10 — Checkout Architecture (Sem Login)

## 1. Visão Geral
Arquitetura para permitir que usuários criem cartões e paguem via Shopify sem a necessidade de criar uma conta prévia (Guest Creation).

## 2. Fluxo de Dados

1. **Client-Side Build**: O criador edita o cartão. Os dados vivem no estado da aplicação.
2. **Temporary Post**: Ao clicar em "Ir para Pagamento", o frontend envia os dados para um endpoint `/api/create-pending-card`.
3. **Pending Store**: O backend salva os dados em uma tabela `pending_cards` e gera um `pending_id`.
4. **Shopify Link**: O backend chama a API do Shopify Criando um Checkout que contém:
    - O valor fixo do produto "Caneco Digital".
    - `attributes` ou `note_attributes` contendo o `pending_id`.
5. **Redirect**: O criador é enviado para o subdomínio do Shopify para pagar.

## 3. Pós-Pagamento (O Pulo do Gato)

1. **Webhook**: O Shopify envia um webhook `orders/paid` para o nosso backend.
2. **Activation**: O backend lê o `pending_id` nos atributos do pedido.
3. **Migration**: O backend move os dados de `pending_cards` para a tabela oficial `cards`, gera o `access_token` final.
4. **Link Generation**: O link final será `caneco.com.br/play/[access_token]`.
5. **E-mail**: O sistema envia automaticamente o link para o e-mail que o criador preencheu no checkout do Shopify.

## 4. Vínculo Técnico
- **Shopify Part**: Storefront API para criação de checkouts dinâmicos.
- **Backend Part**: Node.js/Edge Functions para processar webhooks e persistência.

## 5. Falhas e Edge Cases
- **Checkout Abandonado**: Dados em `pending_cards` são deletados após 24h sem pagamento.
- **Webhook Atrasado**: Se o webhook demorar, a landing de sucesso deve ter um botão "Já paguei, verificar" que consulta o status do pedido via Admin API.
