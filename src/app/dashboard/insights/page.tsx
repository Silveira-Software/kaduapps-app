'use client';

import { useSession } from '@/lib/session';
import { useQuery } from '@tanstack/react-query';
import { api } from '@/lib/api';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import {
  TrendingUp,
  Eye,
  Heart,
  MessageCircle,
  Share2,
  Bookmark,
  Play,
  Loader2,
} from 'lucide-react';
import {
  LineChart,
  Line,
  AreaChart,
  Area,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  CartesianGrid,
} from 'recharts';
import { formatDistanceToNow } from 'date-fns';
import { ptBR } from 'date-fns/locale';

export default function InsightsPage() {
  const { session } = useSession();
  const { data, isLoading } = useQuery({
    queryKey: ['insights'],
    queryFn: () => api.insights.overview(session!.token),
    enabled: !!session,
  });

  if (isLoading) {
    return (
      <div className="flex items-center justify-center py-20">
        <Loader2 className="h-8 w-8 animate-spin text-muted-foreground" />
      </div>
    );
  }

  const totals = data?.totals || {
    impressions: 0,
    reach: 0,
    likes: 0,
    comments: 0,
    shares: 0,
    saves: 0,
    plays: 0,
  };
  const timeseries = data?.timeseries || [];
  const topPosts = data?.topPosts || [];

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold tracking-tight flex items-center gap-2">
          <TrendingUp className="h-7 w-7" />
          Insights
        </h1>
        <p className="text-muted-foreground mt-2">
          Métricas dos últimos 30 dias, atualizadas a cada 6h.
        </p>
      </div>

      {data?.totalPosts === 0 && (
        <Card>
          <CardContent className="py-12 text-center text-sm text-muted-foreground">
            Sem posts publicados ainda. Os insights aparecem após o primeiro post bombar.
          </CardContent>
        </Card>
      )}

      <div className="grid gap-4 md:grid-cols-4">
        <StatCard icon={Eye} label="Impressões" value={totals.impressions} color="text-blue-400" />
        <StatCard icon={TrendingUp} label="Alcance" value={totals.reach} color="text-green-400" />
        <StatCard icon={Play} label="Plays" value={totals.plays} color="text-purple-400" />
        <StatCard icon={Heart} label="Curtidas" value={totals.likes} color="text-red-400" />
      </div>

      <div className="grid gap-4 md:grid-cols-4">
        <StatCard icon={MessageCircle} label="Comentários" value={totals.comments} color="text-amber-400" />
        <StatCard icon={Share2} label="Compartilhamentos" value={totals.shares} color="text-cyan-400" />
        <StatCard icon={Bookmark} label="Salvos" value={totals.saves} color="text-pink-400" />
        <StatCard
          icon={TrendingUp}
          label="Engajamento"
          value={totals.likes + totals.comments + totals.shares}
          color="text-emerald-400"
        />
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Views & Engajamento por dia</CardTitle>
        </CardHeader>
        <CardContent>
          {timeseries.length === 0 ? (
            <p className="text-sm text-muted-foreground text-center py-10">
              Aguardando dados...
            </p>
          ) : (
            <div style={{ width: '100%', height: 280 }}>
              <ResponsiveContainer>
                <AreaChart data={timeseries}>
                  <defs>
                    <linearGradient id="viewsGrad" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="#00ff88" stopOpacity={0.4} />
                      <stop offset="100%" stopColor="#00ff88" stopOpacity={0} />
                    </linearGradient>
                    <linearGradient id="engGrad" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="#a855f7" stopOpacity={0.4} />
                      <stop offset="100%" stopColor="#a855f7" stopOpacity={0} />
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke="#1f1f1f" />
                  <XAxis dataKey="date" stroke="#666" fontSize={11} />
                  <YAxis stroke="#666" fontSize={11} />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: '#0a0a0a',
                      border: '1px solid #1f1f1f',
                      borderRadius: 8,
                    }}
                  />
                  <Area
                    type="monotone"
                    dataKey="views"
                    stroke="#00ff88"
                    fill="url(#viewsGrad)"
                    strokeWidth={2}
                  />
                  <Area
                    type="monotone"
                    dataKey="engagement"
                    stroke="#a855f7"
                    fill="url(#engGrad)"
                    strokeWidth={2}
                  />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          )}
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Top posts da semana</CardTitle>
        </CardHeader>
        <CardContent>
          {topPosts.length === 0 ? (
            <p className="text-sm text-muted-foreground text-center py-6">
              Sem dados ainda
            </p>
          ) : (
            <div className="space-y-2">
              {topPosts.map((p) => (
                <div
                  key={p.id}
                  className="flex items-center justify-between p-3 rounded-lg bg-muted/40"
                >
                  <div className="flex-1 min-w-0 mr-4">
                    <p className="text-sm truncate">{p.caption}</p>
                    <p className="text-xs text-muted-foreground mt-1">
                      @{p.username} ·{' '}
                      {p.publishedAt &&
                        formatDistanceToNow(new Date(p.publishedAt), {
                          locale: ptBR,
                          addSuffix: true,
                        })}
                    </p>
                  </div>
                  <div className="flex gap-3 text-xs">
                    <span className="text-blue-400">
                      <Eye className="h-3 w-3 inline mr-1" />
                      {(p.impressions || 0).toLocaleString('pt-BR')}
                    </span>
                    <span className="text-red-400">
                      <Heart className="h-3 w-3 inline mr-1" />
                      {(p.likes || 0).toLocaleString('pt-BR')}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}

function StatCard({
  icon: Icon,
  label,
  value,
  color = 'text-foreground',
}: {
  icon: any;
  label: string;
  value: number;
  color?: string;
}) {
  return (
    <Card>
      <CardContent className="pt-6">
        <div className="flex items-center justify-between">
          <p className="text-xs text-muted-foreground">{label}</p>
          <Icon className={`h-4 w-4 ${color}`} />
        </div>
        <p className="text-2xl font-bold mt-2">
          {value.toLocaleString('pt-BR')}
        </p>
      </CardContent>
    </Card>
  );
}
