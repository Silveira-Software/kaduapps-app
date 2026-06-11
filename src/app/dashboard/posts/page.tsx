'use client';

import { useSession } from '@/lib/session';
import { useQuery } from '@tanstack/react-query';
import { api } from '@/lib/api';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import Link from 'next/link';
import { FileVideo, Plus, Instagram, Music2 } from 'lucide-react';
import { formatDistanceToNow } from 'date-fns';
import { ptBR } from 'date-fns/locale';

const statusColors: Record<string, string> = {
  DRAFT: 'bg-gray-500/20 text-gray-300',
  SCHEDULED: 'bg-blue-500/20 text-blue-300',
  PUBLISHING: 'bg-amber-500/20 text-amber-300',
  PUBLISHED: 'bg-green-500/20 text-green-300',
  FAILED: 'bg-red-500/20 text-red-300',
};

const statusLabels: Record<string, string> = {
  DRAFT: 'Rascunho',
  SCHEDULED: 'Agendado',
  PUBLISHING: 'Publicando',
  PUBLISHED: 'Publicado',
  FAILED: 'Falhou',
};

export default function PostsPage() {
  const { session } = useSession();
  const { data, isLoading } = useQuery({
    queryKey: ['posts'],
    queryFn: () => api.posts.list(session!.token),
    enabled: !!session,
  });

  const posts = data?.posts || [];

  return (
    <div className="space-y-8">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Posts</h1>
          <p className="text-muted-foreground mt-2">Histórico e fila de publicação.</p>
        </div>
        <Button asChild>
          <Link href="/dashboard/posts/new">
            <Plus className="h-4 w-4 mr-2" />
            Novo post
          </Link>
        </Button>
      </div>

      {isLoading && <p className="text-sm text-muted-foreground">Carregando...</p>}

      {!isLoading && posts.length === 0 && (
        <Card>
          <CardContent className="py-12 text-center">
            <FileVideo className="h-12 w-12 mx-auto text-muted-foreground mb-4" />
            <p className="text-muted-foreground mb-4">Nenhum post ainda.</p>
            <Button asChild>
              <Link href="/dashboard/posts/new">
                <Plus className="h-4 w-4 mr-2" />
                Criar primeiro post
              </Link>
            </Button>
          </CardContent>
        </Card>
      )}

      <div className="space-y-3">
        {posts.map((post: any) => (
          <Card key={post.id}>
            <CardContent className="pt-6">
              <div className="flex items-start gap-4">
                {post.thumbnailUrl ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img
                    src={post.thumbnailUrl}
                    alt=""
                    className="h-20 w-20 rounded-md object-cover bg-muted"
                  />
                ) : (
                  <div className="h-20 w-20 rounded-md bg-muted flex items-center justify-center">
                    <FileVideo className="h-6 w-6 text-muted-foreground" />
                  </div>
                )}
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 mb-2">
                    {post.socialAccount?.platform === 'INSTAGRAM' && (
                      <Instagram className="h-4 w-4 text-muted-foreground" />
                    )}
                    {post.socialAccount?.platform === 'TIKTOK' && (
                      <Music2 className="h-4 w-4 text-muted-foreground" />
                    )}
                    <span className="text-sm text-muted-foreground">
                      @{post.socialAccount?.username}
                    </span>
                    <span className={`text-xs px-2 py-0.5 rounded ${statusColors[post.status]}`}>
                      {statusLabels[post.status]}
                    </span>
                  </div>
                  <p className="text-sm line-clamp-2">{post.caption}</p>
                  <p className="text-xs text-muted-foreground mt-2">
                    {formatDistanceToNow(new Date(post.createdAt), {
                      addSuffix: true,
                      locale: ptBR,
                    })}
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
