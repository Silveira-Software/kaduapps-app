# Silveira Dashboard

Frontend Next.js do Silveira Stack.

## Stack
- Next.js 15 (App Router)
- React 19
- Tailwind CSS + shadcn/ui
- TanStack Query
- Sonner (toasts)

## Rodando

```bash
pnpm install
cp .env.example .env.local
pnpm dev
```

Abre em http://localhost:3001

**Importante:** o backend `silveira-stack` precisa estar rodando em http://localhost:3000.

## Estrutura

```
src/
├── app/
│   ├── layout.tsx          # Providers (Session, Query, Toaster)
│   ├── page.tsx            # Redireciona /login ou /dashboard
│   ├── login/
│   ├── signup/
│   └── dashboard/
│       ├── layout.tsx      # Sidebar + auth guard
│       ├── page.tsx        # Visão geral
│       ├── accounts/       # OAuth IG/TikTok
│       ├── posts/          # Histórico de posts
│       ├── ai/             # Roteiro, caption, DM (Claude)
│       ├── automations/    # (post App Review)
│       └── settings/       # API tokens, MCP config
├── components/ui/          # shadcn primitives
└── lib/
    ├── api.ts              # Cliente do backend
    ├── session.tsx         # Context de autenticação
    ├── query.tsx           # TanStack Query provider
    └── utils.ts
```

## Deploy

Vercel funciona out-of-the-box. Setar `NEXT_PUBLIC_API_URL` apontando pro backend em produção.
