#!/bin/bash
# Deploy do silveira-dashboard no CloudPanel
set -e
cd /home/silveira-dashboard/htdocs/silveirastack.com.br

echo "==> Pull do código novo"
git pull origin main

echo "==> Instalar dependências"
pnpm install --frozen-lockfile

echo "==> Build Next.js"
pnpm build

echo "==> Reload PM2"
pm2 reload ecosystem.config.cjs --update-env

echo "==> Status"
pm2 status

echo "✅ Deploy completo!"
