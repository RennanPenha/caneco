# 14 — Project Structure

## 1. Organização Estratégica
O projeto é dividido em domínios claros: o ecossistema do **Criador** (ferramenta de edição) e o ecossistema do **Destinatário** (card imersivo).

## 2. Estrutura Proposta

```
/src
  /api              # Serviços de integração (Giphy, Shopify, Backend)
  /components       # Componentes compartilhados (Buttons, Modals, Layouts)
    /common         # UI base (Pills, Icons, Typography)
    /creator        # Componentes exclusivos do fluxo de edição
    /recipient      # Componentes da interface imersiva do card
      /CardShell    # O container central do cartão
      /HUD          # Volume, Help, Progress Dots
  /features         # Lógicas complexas por domínio
    /minigames      # O coração do destinatário
      /runtime      # Motor de execução dos games
      /games        # Implementação individual (Slippery, Rain, etc)
  /hooks            # Hooks customizados (useGameStates, useLocalStorage)
  /pages            # Roteamento principal
    /Home           # Landing Page
    /Creator        # Rota de edição
    /Checkout       # Rota de sucesso/status do pedido
    /Play           # Rota única do destinatário (/play/:token)
  /services         # Implementação de Giphy, Shopify, Analytics
  /state            # Gerenciamento de estado (Context API ou similar leve)
  /styles           # CSS Variables, Global Resets, Themes
  /types            # Definições TypeScript (Cards, Games, Giphy)
  /utils            # Helpers, mathematical utils, random generators
```

## 3. Divisão do Recipient (Minigames)
Os minigames não são apps isolados; eles vivem como componentes plugáveis dentro do `CardShell`.

```
/features/minigames
  /games
    /SlipperyButton
      SlipperyButton.tsx
      SlipperyButton.module.css
      logic.ts
    /FindTheNo
      FindTheNo.tsx
      FindTheNo.module.css
```

## 4. Integrações Externas
A pasta `/services` isola a complexidade das APIs de terceiros.

- `giphy.service.ts`: Métodos de busca e mapeamento de payloads.
- `shopify.service.ts`: Geração de links de checkout.
- `analytics.service.ts`: Despacho de eventos customizados.

## 5. Escalabilidade e Clareza
- **CSS Modules**: Garantem que o estilo de um minigame não "vaze" para o outro.
- **index.ts (Barrels)**: Usados para exportar de forma limpa, permitindo `import { Card } from '@/components/recipient'`.
