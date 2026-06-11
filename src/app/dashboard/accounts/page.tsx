'use client';

import { useSearchParams } from 'next/navigation';
import { useSession } from '@/lib/session';
import { useQuery } from '@tanstack/react-query';
import { api } from '@/lib/api';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { useEffect } from 'react';
import { toast } from 'sonner';
import { Instagram, Music2, CheckCircle2, Plus } from 'lucide-react';

export default function AccountsPage() {
  const { session } = useSession();
  const params = useSearchParams();

  useEffect(() => {
    const connected = params.get('connected');
    if (connected === 'meta') toast.success('Instagram conectado!');
    if (connected === 'tiktok') toast.success('TikTok conectado!');
  }, [params]);

  const { data, isLoading } = useQuery({
    queryKey: ['accounts'],
    queryFn: () => api.accounts.list(session!.token),
    enabled: !!session,
  });

  const accounts = data?.accounts || [];
  const ig = accounts.find((a) => a.platform === 'INSTAGRAM');
  const tt = accounts.find((a) => a.platform === 'TIKTOK');

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Contas conectadas</h1>
        <p className="text-muted-foreground mt-2">
          Conecte Instagram (Business/Creator) e TikTok via OAuth oficial.
        </p>
      </div>

      <div className="grid gap-4 md:grid-cols-2">
        <PlatformCard
          icon={Instagram}
          name="Instagram"
          account={ig}
          connectUrl={
            session ? api.accounts.connectMeta(session.workspace.id) : '#'
          }
          requirement="Precisa ser conta Business ou Creator vinculada a uma Página Facebook."
        />
        <PlatformCard
          icon={Music2}
          name="TikTok"
          account={tt}
          connectUrl={
            session ? api.accounts.connectTikTok(session.workspace.id) : '#'
          }
          requirement="App em modo sandbox publica vídeos só como privado até passar audit."
        />
      </div>

      {!ig && !tt && !isLoading && (
        <Card>
          <CardHeader>
            <CardTitle>Antes de começar</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3 text-sm text-muted-foreground">
            <p>1. Converta sua conta IG pra Business ou Creator</p>
            <p>2. Vincule a uma Página do Facebook</p>
            <p>3. Crie um App no developers.facebook.com com permissões instagram_*</p>
            <p>4. Preencha META_APP_ID e META_APP_SECRET no .env do backend</p>
            <p>5. Mesma coisa pro TikTok em developers.tiktok.com</p>
          </CardContent>
        </Card>
      )}
    </div>
  );
}

function PlatformCard({
  icon: Icon,
  name,
  account,
  connectUrl,
  requirement,
}: {
  icon: any;
  name: string;
  account?: any;
  connectUrl: string;
  requirement: string;
}) {
  const connected = !!account;

  return (
    <Card>
      <CardHeader>
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Icon className="h-6 w-6" />
            <CardTitle>{name}</CardTitle>
          </div>
          {connected && (
            <CheckCircle2 className="h-5 w-5 text-green-500" />
          )}
        </div>
        {!connected && <CardDescription>{requirement}</CardDescription>}
      </CardHeader>
      <CardContent>
        {connected ? (
          <div className="space-y-3">
            <div className="flex items-center gap-3">
              {account.avatarUrl && (
                // eslint-disable-next-line @next/next/no-img-element
                <img
                  src={account.avatarUrl}
                  alt={account.username}
                  className="h-12 w-12 rounded-full"
                />
              )}
              <div>
                <p className="font-medium">@{account.username}</p>
                <p className="text-sm text-muted-foreground">{account.displayName}</p>
              </div>
            </div>
            <Button variant="outline" size="sm" asChild>
              <a href={connectUrl}>Reconectar</a>
            </Button>
          </div>
        ) : (
          <Button asChild>
            <a href={connectUrl}>
              <Plus className="h-4 w-4 mr-2" />
              Conectar {name}
            </a>
          </Button>
        )}
      </CardContent>
    </Card>
  );
}
