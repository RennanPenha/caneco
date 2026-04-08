# 12 — Tracking & Analytics

## 1. Objetivo
Monitorar a saúde do produto, entender em qual minigame os usuários desistem e validar a taxa de conversão final para o "NÃO".

## 2. Eventos do Criador (Creator Flow)
- `creator_start`: Iniciou a edição.
- `creator_gif_search`: Usou a busca do Giphy.
- `creator_preview`: Abriu o modo preview.
- `creator_checkout_click`: Clicou para pagar.
- `creator_success`: Chegou na página pós-venda.

## 3. Eventos do Destinatário (Recipient Flow)
- `recipient_open`: Abriu o link único.
- `recipient_minigame_start`: Iniciou o minigame [ID].
- `recipient_minigame_win`: Terminou o minigame [ID] com sucesso (especificar se foi no SIM ou NÃO).
- `recipient_minigame_fail`: Desistiu ou expirou o tempo no minigame [ID].
- `recipient_complete`: Chegou na tela final.
- `recipient_final_result`: Disparado com o valor final ('SIM' ou 'NÃO').

## 4. Métricas Cruciais (KPIs)
- **Conversion Rate**: `creator_success / creator_start`.
- **Card Play Rate**: `recipient_open / creator_success`.
- **Engagement Depth**: Qual a % de usuários que chega até o Minigame 05.
- **Asymmetry Ratio**: % de usuários que conseguem chegar no resultado "NÃO" versus os que "cedem" ao "SIM".
- **Average Interaction Time**: Tempo médio total da experiência do destinatário.

## 5. Ferramentas Recomendadas
- **Simple Analytics / Plausible**: Para privacidade total (SaaS ético).
- **PostHog**: Para funis de conversão e gravação de sessão (de-identified).
- **Custom Backend Logs**: Para registro de respostas finais no banco de dados.
