# Jurisdição — Landing de apresentação (investidores)

Landing page **one-page** de apresentação da Jurisdição, pensada para pitch a fundos de
investimento. App **Next.js 15 + TypeScript + Tailwind** autossuficiente — pode ser hospedado
separadamente do projeto principal (Vercel, Netlify, etc.).

> Página **puramente de apresentação**: não captura dados e não tem CTAs/formulários de contato.

## Como rodar / visualizar

```bash
cd landing-investidores
npm install
npm run dev      # http://localhost:3100
```

Para build de produção:

```bash
npm run build && npm start   # http://localhost:3100
```

## Estrutura

```
landing-investidores/
├── app/
│   ├── layout.tsx        # fontes (Inter) + metadados
│   ├── globals.css       # base, foco acessível, prefers-reduced-motion
│   └── page.tsx          # monta as seções na ordem do pitch
├── components/
│   ├── site-header.tsx   # header fixo com âncoras
│   ├── product-mockup.tsx# mockup do produto em CSS (Kanban + revisão humana)
│   ├── reveal.tsx        # animação fade/slide on-scroll (IntersectionObserver)
│   ├── ui.tsx            # Container, Eyebrow
│   ├── site-footer.tsx
│   └── sections/         # hero, problem, solution, features, differentials,
│                         #   traction, market, social-proof, team, closing
├── lib/
│   ├── site.ts           # nome da marca / tagline
│   └── utils.ts          # helper cn()
└── tailwind.config.ts    # paleta consolidada (navy + emerald + slate)
```

## Paleta de cores (final)

Consolidada a partir da identidade do produto (token `--primary` do app = navy; verde-esmeralda
já usado nos selos de confiança/LGPD). Contraste verificado para WCAG AA.

| Papel | Token | HEX |
|---|---|---|
| Fundo escuro (hero/seções) | `ink` | `#0A1020` |
| Navy 900 (texto forte) | `navy-900` | `#0F172A` |
| Navy 800 | `navy-800` | `#16223D` |
| Destaque / CTA visual | `accent-500` | `#10B981` |
| Destaque escuro | `accent-600` | `#059669` |
| Destaque claro (badges) | `accent-50` | `#ECFDF5` |
| Glow / detalhe | `accent-400` | `#34D399` |
| Texto secundário | slate-600 | `#475569` |
| Bordas / fundo claro | slate-200 / slate-50 | `#E2E8F0` / `#F8FAFC` |
| Fundo claro | white | `#FFFFFF` |

Tipografia: **Inter** (via `next/font`), com tracking apertado nos títulos e figuras tabulares
nos números.

## Placeholders a preencher com dados reais

Tudo que depende de dado de negócio está marcado com `[INSERIR ...]`. Localize-os assim:

```bash
grep -rn "INSERIR\|\[LOGO\|\[foto\]" components app
```

| Onde | Arquivo | O que preencher |
|---|---|---|
| **Tração / Métricas** | `components/sections/traction.tsx` | 4 indicadores reais (ex.: escritórios ativos, processos sob gestão, crescimento MoM, horas economizadas). Prefira métricas auditáveis: MRR, retenção, NPS, CAC/LTV. |
| **Mercado** | `components/sections/market.tsx` | TAM / SAM / SOM com fontes citáveis (OAB, CNJ, relatórios). |
| **Depoimentos** | `components/sections/social-proof.tsx` | 2 citações, nomes, cargos/escritórios e fotos. |
| **Logos** | `components/sections/social-proof.tsx` | 4 logos de clientes/parceiros. |
| **Time** | `components/sections/team.tsx` | Nomes, cargos, bios e fotos do time fundador. |
| **Ano do rodapé** | `components/site-footer.tsx` | Constante `year` (atualmente 2026). |

> Os números do mockup do produto (`product-mockup.tsx`) são ilustrativos do layout do app, não
> métricas de negócio — não precisam de dado real, mas podem ser ajustados se desejar.

## Sugestões de melhorias futuras

1. **Vídeo/animação no hero** — substituir o mockup estático por um screencast curto (loop, sem
   áudio) mostrando o fluxo de aprovação de uma peça em tempo real.
2. **Seção de roadmap** — linha do tempo (passado/agora/próximos 12 meses) reforçando execução e
   visão de produto para o investidor.
3. **Deck embedado / "data room"** — caso decida adicionar interação no futuro, uma área com o
   pitch deck e métricas vivas (gráficos) embedados.
```
