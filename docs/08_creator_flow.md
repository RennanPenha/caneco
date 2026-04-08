# 08 — Creator Flow (Fluxo do Criador)

## 1. Objetivo
Guiar o criador na construção de um cartão personalizado de forma rápida, fluida e visualmente gratificante, culminando no checkout.

## 2. Etapas do Fluxo

### ETAPA A: Definição do Conteúdo
1. **A Pergunta**: Input de texto (Máx 60 caracteres). Placeholder: "Bora liberar esse caneco?".
2. **O Visual**: Seletor de GIF integrado com Giphy API. O criador busca uma palavra-chave e escolhe um GIF que será o centro do cartão.
3. **A Vibe**: Seleção de Paleta (Preset 1, 2 ou 3). Altera o background atmosférico do cartão.

### ETAPA B: Preview
1. O criador vê um preview funcional do cartão (pode testar o Slippery Button).
2. Botão "Ficou top, bora!" leva para o checkout.

### ETAPA C: Identificação e Pagamento
1. O criador insere apenas:
    - E-mail (para receber o link do cartão).
    - Nome do destinatário (opcional, para personalização básica).
2. Redirecionamento para processamento de pagamento via Shopify.

### ETAPA D: Finalização
1. Landing page de Sucesso: "Seu cartão está pronto para ser enviado!".
2. Opções: Copiar Link, Compartilhar no WhatsApp, Ver Comprovante.

## 3. Dados Preenchidos
- `main_question`: string
- `gif_id`: string (url/id do giphy)
- `theme_id`: string (id do preset de cores)
- `creator_email`: string
- `recipient_name`: string (opcional)

## 4. Pontos de Salvamento
- O projeto é salvo em `localStorage` durante a criação.
- Só é persistido no DB após a criação do checkout ou pagamento confirmado.

## 5. Passagem para Checkout
- O sistema gera um `draft_order` ou `checkout_url` no Shopify via Admin API ou Storefront API.
- Passa o `card_uuid` nos metadados do pedido do Shopify.
