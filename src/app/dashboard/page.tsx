'use client';

import { useSession } from '@/lib/session';
import { useQuery } from '@tanstack/react-query';
import { api } from '@/lib/api';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import Link from 'next/link';
import { Sparkles, FileVideo, Link2, TrendingUp, Calendar, Target } from 'lucide-react';

const planoSemana = [
  { dia: 'Seg', tarefa: 'Reels: projeto do GitHub em 30s' },
  { dia: 'Ter', tarefa: 'Carrossel: 5 prompts que uso todo dia' },
  { dia: 'Qua', tarefa: 'Reels: bug engraçado + solução com IA' },
  { dia: 'Qui', tarefa: 'Reels: comparativo de modelos IA' },
  { dia: 'Sex', tarefa: 'Reels: builder in public' },
  { dia: 'Sáb', tarefa: 'Story: bastidores + caixa de perguntas' },
  { dia: 'Dom', tarefa: 'Carrossel: resumo da semana' },
];

export default function DashboardPage() {
  const { session } = useSession();

  const { data: accounts } = useQuery({
    queryKey: ['accounts'],
    queryFn: () => api.accounts.list(session!.token),
    enabled: !!session,
  });

  const { data: posts } = useQuery({
    queryKey: ['posts'],
    queryFn: () => api.posts.list(session!.token),
    enabled: !!session,
  });

  const igAccount = accounts?.accounts?.find((a) => a.platform === 'INSTAGRAM');
  const ttAccount = accounts?.accounts?.find((a) => a.platform === 'TIKTOK');
  const totalPosts = posts?.posts?.length || 0;
  const publishedPosts = posts?.posts?.filter((p) => p.status === 'PUBLISHED').length || 0;

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">
          E aí, {session?.user.name?.split(' ')[0] || 'criador'} 👋
        </h1>
        <p className="text-muted-foreground mt-2">
          Bora pro próximo dia de construção. Cada vídeo te aproxima de 10k.
        </p>
      </div>

      <div className="grid gap-4 md:grid-cols-4">
        <StatCard
          icon={Link2}
          label="Instagram"
          value={igAccount?.username ? `@${igAccount.username}` : 'Não conectado'}
          variant={igAccount ? 'success' : 'muted'}
        />
        <StatCard
          icon={Link2}
          label="TikTok"
          value={ttAccount?.username ? `@${ttAccount.username}` : 'Não conectado'}
          variant={ttAccount ? 'success' : 'muted'}
        />
        <StatCard icon={FileVideo} label="Posts criados" value={String(totalPosts)} />
        <StatCard icon={TrendingUp} label="Publicados" value={String(publishedPosts)} />
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Target className="h-5 w-5" />
            Foco de hoje
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-3">
          <p>
            Gravar 1 Reels mostrando um projeto do seu GitHub em 30s. Hook nos primeiros 3
            segundos: "Fiz isso em 1 dia com IA".
          </p>
          <div className="flex gap-2 flex-wrap">
            <Button asChild>
              <Link href="/dashboard/ai">
                <Sparkles className="h-4 w-4 mr-2" />
                Gerar roteiro com Claude
              </Link>
            </Button>
            <Button variant="outline" asChild>
              <Link href="/dashboard/posts">Criar post</Link>
            </Button>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Calendar className="h-5 w-5" />
            Plano da semana
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-2">
          {planoSemana.map((d) => (
            <div
              key={d.dia}
              className="flex items-center gap-4 p-3 rounded-md bg-muted/50"
            >
              <span className="font-semibold text-sm w-8 text-primary">{d.dia}</span>
              <span className="text-sm">{d.tarefa}</span>
            </div>
          ))}
        </CardContent>
      </Card>
    </div>
  );
}

function StatCard({
  icon: Icon,
  label,
  value,
  variant = 'default',
}: {
  icon: any;
  label: string;
  value: string;
  variant?: 'default' | 'success' | 'muted';
}) {
  return (
    <Card>
      <CardContent className="pt-6">
        <div className="flex items-center justify-between">
          <p className="text-sm text-muted-foreground">{label}</p>
          <Icon
            className={`h-4 w-4 ${
              variant === 'success' ? 'text-green-500' : 'text-muted-foreground'
            }`}
          />
        </div>
        <p className="text-2xl font-bold mt-2 truncate">{value}</p>
      </CardContent>
    </Card>
  );
}
