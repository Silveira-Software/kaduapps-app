'use client';

import { useState } from 'react';
import { useSession } from '@/lib/session';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { api } from '@/lib/api';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Key, Copy, Trash2, AlertTriangle } from 'lucide-react';
import { toast } from 'sonner';

export default function SettingsPage() {
  const { session } = useSession();
  const qc = useQueryClient();
  const [name, setName] = useState('');
  const [newToken, setNewToken] = useState<string | null>(null);

  const { data } = useQuery({
    queryKey: ['tokens'],
    queryFn: () => api.workspaces.listTokens(session!.token, session!.workspace.id),
    enabled: !!session,
  });

  const create = useMutation({
    mutationFn: () =>
      api.workspaces.createToken(session!.token, session!.workspace.id, {
        name,
        scopes: ['ai:generate', 'posts:read', 'posts:write'],
      }),
    onSuccess: (data) => {
      setNewToken(data.token);
      setName('');
      qc.invalidateQueries({ queryKey: ['tokens'] });
      toast.success('Token criado! Guarda agora porque não vai aparecer de novo.');
    },
  });

  const tokens = data?.tokens || [];

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">API & Tokens</h1>
        <p className="text-muted-foreground mt-2">
          Tokens pra usar o Silveira Stack via API REST ou MCP no Claude Code.
        </p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Criar novo token</CardTitle>
          <CardDescription>
            Permite gerar roteiros, captions, publicar posts e ler dados via API.
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-3">
          <div className="flex gap-2">
            <Input
              placeholder="Nome (ex: Claude Code, automação N8N, etc)"
              value={name}
              onChange={(e) => setName(e.target.value)}
            />
            <Button
              onClick={() => create.mutate()}
              disabled={!name || create.isPending}
            >
              <Key className="h-4 w-4 mr-2" />
              Gerar
            </Button>
          </div>

          {newToken && (
            <div className="rounded-md border border-amber-500/30 bg-amber-500/10 p-4 space-y-2">
              <div className="flex items-center gap-2 text-amber-300 text-sm font-medium">
                <AlertTriangle className="h-4 w-4" />
                Copia agora — não vai aparecer de novo
              </div>
              <div className="flex gap-2">
                <code className="flex-1 px-3 py-2 bg-background rounded text-sm font-mono break-all">
                  {newToken}
                </code>
                <Button
                  variant="outline"
                  size="icon"
                  onClick={() => {
                    navigator.clipboard.writeText(newToken);
                    toast.success('Copiado!');
                  }}
                >
                  <Copy className="h-4 w-4" />
                </Button>
              </div>
              <Button variant="ghost" size="sm" onClick={() => setNewToken(null)}>
                Já guardei, fechar
              </Button>
            </div>
          )}
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Seus tokens ativos</CardTitle>
        </CardHeader>
        <CardContent>
          {tokens.length === 0 && (
            <p className="text-sm text-muted-foreground">Nenhum token criado ainda.</p>
          )}
          <div className="space-y-2">
            {tokens.map((t: any) => (
              <div
                key={t.id}
                className="flex items-center justify-between p-3 rounded-md border"
              >
                <div>
                  <p className="font-medium text-sm">{t.name}</p>
                  <p className="text-xs text-muted-foreground font-mono">
                    {t.prefix}...
                  </p>
                </div>
                <Button variant="ghost" size="icon">
                  <Trash2 className="h-4 w-4 text-destructive" />
                </Button>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Configurar no Claude Code (MCP)</CardTitle>
          <CardDescription>
            Adiciona o Silveira Stack como MCP server pra usar via Claude Code/Desktop.
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-3">
          <p className="text-sm">
            Adiciona ao seu <code className="bg-muted px-1 py-0.5 rounded text-xs">~/.claude.json</code>:
          </p>
          <pre className="text-xs bg-muted p-4 rounded overflow-x-auto">
{`{
  "mcpServers": {
    "silveira-stack": {
      "command": "npx",
      "args": ["-y", "@silveira/mcp-server"],
      "env": {
        "SILVEIRA_API_URL": "${process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3000'}",
        "SILVEIRA_API_TOKEN": "silv_seu_token_aqui"
      }
    }
  }
}`}
          </pre>
        </CardContent>
      </Card>
    </div>
  );
}
