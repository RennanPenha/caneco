# 17 — External Integrations

## 1. Giphy API (Busca de GIFs)

### Fluxo de Busca
- O frontend faz a chamada para `api.giphy.com/v1/gifs/search`.
- Parâmetros: `q` (termo do usuário), `limit` (ex: 20), `rating` (g).

### Persistência
Não salvamos o arquivo binário. Salvamos apenas o objeto de referência:
```json
{
  "id": "giphy_id_aBc123",
  "url": "https://media1.giphy.com/media/.../giphy.gif",
  "preview_url": "..."
}
```

---

## 2. Shopify (Pagamento e Ativação)

### Vínculo com Projeto Temporário
1. O criador monta o card -> Salvamos no DB como `pending_cards`.
2. Geramos o Checkout no Shopify passando o `pending_id` como um **Custom Attribute**.

### Processamento de Webhook
O backend deve escutar o evento `checkouts/update` (opcional) e obrigatoriamente `orders/paid`.

**Lógica do Webhook `orders/paid`**:
- Extrair o `pending_id` do campo `note_attributes` do pedido.
- Buscar o documento correspondente em `pending_cards`.
- Ativar o cartão (Mudar status para `active`, gerar token de acesso final).
- Enviar e-mail para o cliente (Shopify Customer Email) com o link final.

### Segurança e Integridade
- **Verificação de Assinatura**: Validar o cabeçalho `X-Shopify-Hmac-Sha256` em todas as chamadas de webhook.
- **Idempotência**: Garantir que o mesmo webhook processado duas vezes não cause duplicidade.

---

## 3. Fluxo de Falha das Integrações

| Falha | Tratamento Sugerido |
|---|---|
| **Giphy fora do ar** | Exibir placeholder genérico (GIF de erro divertido) ou campo de fallback. |
| **Shopify Webhook atrasado** | O criador entra numa tela de "Aguardando Pagamento" com Polling de status. |
| **Erro de Persistência** | Logar erro, alertar admin e re-tentar via fila de eventos. |
