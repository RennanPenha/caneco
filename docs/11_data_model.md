# 11 — Data Model (Modelo de Dados)

## 1. Entidades Principais

### Table: `cards` (O Cartão Ativo)
Configuração final do cartão após o pagamento.
- `id`: UUID (Primary Key)
- `access_token`: String (Unique, usado na URL)
- `creator_email`: String
- `recipient_name`: String
- `question_text`: String
- `giphy_id`: String
- `theme_id`: String
- `shopify_order_id`: String (FK para conferência)
- `status`: Enum ('paid', 'opened', 'completed', 'expired')
- `created_at`: Timestamp
- `expires_at`: Timestamp

### Table: `responses` (Resultados)
Registra como o destinatário interagiu.
- `id`: UUID (Primary Key)
- `card_id`: UUID (Foreign Key)
- `minigame_results`: JSONB (Ex: `{"01": "NO", "02": "YES", ...}`)
- `final_answer`: Enum ('SIM', 'NÃO')
- `finished_at`: Timestamp

### Table: `pending_cards` (Drafts)
Dados temporários antes do pagamento.
- `id`: UUID
- `payload`: JSONB (Contendo todos os campos do card)
- `created_at`: Timestamp

## 2. Relações
- Um `card` tem exatamente uma `response` (ou nenhuma se não foi jogado).
- Um `pending_card` vira um `card` após o webhook de pagamento.

## 3. Estados do Projeto
- **Draft**: Existindo apenas no `localStorage` ou `pending_cards`.
- **Active**: Pago e disponível para o destinatário.
- **Done**: Jogado e com resposta capturada.
- **Archived**: Passou da data de validade (ex: 30 dias).
