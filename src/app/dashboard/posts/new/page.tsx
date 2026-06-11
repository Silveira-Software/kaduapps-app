'use client';

import { useState, useRef } from 'react';
import { useRouter } from 'next/navigation';
import { useSession } from '@/lib/session';
import { useQuery } from '@tanstack/react-query';
import { api } from '@/lib/api';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import {
  Upload,
  Sparkles,
  Loader2,
  CheckCircle2,
  Instagram,
  Music2,
  X,
  Send,
} from 'lucide-react';
import { toast } from 'sonner';
import { cn } from '@/lib/utils';

export default function NewPostPage() {
  const { session } = useSession();
  const router = useRouter();
  const fileRef = useRef<HTMLInputElement>(null);

  const [file, setFile] = useState<File | null>(null);
  const [preview, setPreview] = useState<string | null>(null);
  const [uploadedUrl, setUploadedUrl] = useState<string | null>(null);
  const [uploading, setUploading] = useState(false);

  const [caption, setCaption] = useState('');
  const [topic, setTopic] = useState('');
  const [generatingCaption, setGeneratingCaption] = useState(false);

  const [selectedIg, setSelectedIg] = useState<string | null>(null);
  const [selectedTt, setSelectedTt] = useState<string | null>(null);

  const [scheduledFor, setScheduledFor] = useState('');
  const [publishing, setPublishing] = useState(false);

  const { data: accountsData } = useQuery({
    queryKey: ['accounts'],
    queryFn: () => api.accounts.list(session!.token),
    enabled: !!session,
  });

  const accounts = accountsData?.accounts || [];
  const ig = accounts.find((a) => a.platform === 'INSTAGRAM');
  const tt = accounts.find((a) => a.platform === 'TIKTOK');

  function onFileSelect(e: React.ChangeEvent<HTMLInputElement>) {
    const f = e.target.files?.[0];
    if (!f) return;
    setFile(f);
    setPreview(URL.createObjectURL(f));
    setUploadedUrl(null);
  }

  async function doUpload() {
    if (!file) return;
    setUploading(true);
    try {
      const res = await api.uploads.file(file, session!.token);
      setUploadedUrl(res.url);
      toast.success('Upload concluído');
    } catch (err: any) {
      toast.error(err.message || 'Falha no upload');
    } finally {
      setUploading(false);
    }
  }

  async function generateCaption() {
    if (!topic) {
      toast.error('Escreve um tópico primeiro');
      return;
    }
    setGeneratingCaption(true);
    try {
      const res = await api.ai.caption(session!.token, topic);
      setCaption(res.caption);
    } catch (err: any) {
      toast.error(err.message);
    } finally {
      setGeneratingCaption(false);
    }
  }

  async function publish() {
    if (!uploadedUrl) return toast.error('Faz o upload do vídeo primeiro');
    if (!caption.trim()) return toast.error('Escreve uma caption');
    if (!selectedIg && !selectedTt) return toast.error('Seleciona pelo menos 1 conta');

    setPublishing(true);
    try {
      const result = await api.posts.cross(session!.token, {
        caption,
        mediaUrl: uploadedUrl,
        igAccountId: selectedIg || undefined,
        tiktokAccountId: selectedTt || undefined,
        scheduledFor: scheduledFor || undefined,
      });
      toast.success(
        scheduledFor
          ? `${result.posts.length} post(s) agendado(s)`
          : `${result.posts.length} post(s) na fila de publicação`
      );
      router.push('/dashboard/posts');
    } catch (err: any) {
      toast.error(err.message || 'Falha ao publicar');
    } finally {
      setPublishing(false);
    }
  }

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Novo post</h1>
        <p className="text-muted-foreground mt-2">
          Upload uma vez, publica em Instagram e TikTok simultaneamente.
        </p>
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <div className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="text-base">1. Mídia</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              {!preview ? (
                <button
                  onClick={() => fileRef.current?.click()}
                  className="w-full aspect-[9/16] max-h-[400px] border-2 border-dashed border-border rounded-lg flex flex-col items-center justify-center gap-2 hover:bg-accent/50 transition"
                >
                  <Upload className="h-8 w-8 text-muted-foreground" />
                  <p className="text-sm text-muted-foreground">
                    Clica pra escolher vídeo ou imagem
                  </p>
                  <p className="text-xs text-muted-foreground">MP4, MOV, JPG, PNG até 500MB</p>
                </button>
              ) : (
                <div className="relative">
                  {file?.type.startsWith('video') ? (
                    <video
                      src={preview}
                      controls
                      className="w-full aspect-[9/16] max-h-[400px] rounded-lg bg-muted object-contain"
                    />
                  ) : (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img
                      src={preview}
                      alt=""
                      className="w-full aspect-[9/16] max-h-[400px] rounded-lg bg-muted object-contain"
                    />
                  )}
                  <Button
                    variant="secondary"
                    size="icon"
                    className="absolute top-2 right-2"
                    onClick={() => {
                      setFile(null);
                      setPreview(null);
                      setUploadedUrl(null);
                    }}
                  >
                    <X className="h-4 w-4" />
                  </Button>
                </div>
              )}
              <input
                ref={fileRef}
                type="file"
                accept="video/*,image/*"
                onChange={onFileSelect}
                className="hidden"
              />
              {file && !uploadedUrl && (
                <Button onClick={doUpload} disabled={uploading} className="w-full">
                  {uploading ? (
                    <>
                      <Loader2 className="h-4 w-4 mr-2 animate-spin" />
                      Enviando...
                    </>
                  ) : (
                    <>
                      <Upload className="h-4 w-4 mr-2" />
                      Enviar pro servidor
                    </>
                  )}
                </Button>
              )}
              {uploadedUrl && (
                <div className="flex items-center gap-2 text-sm text-green-500">
                  <CheckCircle2 className="h-4 w-4" />
                  Mídia pronta pra publicação
                </div>
              )}
            </CardContent>
          </Card>
        </div>

        <div className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="text-base">2. Caption</CardTitle>
              <CardDescription>
                Use Claude pra gerar baseado num tópico.
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-3">
              <div className="flex gap-2">
                <Input
                  placeholder="Tópico do post (pra Claude gerar)"
                  value={topic}
                  onChange={(e) => setTopic(e.target.value)}
                />
                <Button
                  onClick={generateCaption}
                  disabled={generatingCaption || !topic}
                  variant="secondary"
                >
                  {generatingCaption ? (
                    <Loader2 className="h-4 w-4 animate-spin" />
                  ) : (
                    <Sparkles className="h-4 w-4" />
                  )}
                </Button>
              </div>
              <Textarea
                placeholder="Caption do post + hashtags..."
                value={caption}
                onChange={(e) => setCaption(e.target.value)}
                rows={10}
                className="font-mono text-sm"
              />
              <p className="text-xs text-muted-foreground">
                {caption.length}/2200 caracteres
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="text-base">3. Onde publicar</CardTitle>
            </CardHeader>
            <CardContent className="space-y-2">
              <PlatformToggle
                icon={Instagram}
                name="Instagram"
                account={ig}
                selected={selectedIg === ig?.id}
                onToggle={() => setSelectedIg(selectedIg === ig?.id ? null : ig?.id || null)}
              />
              <PlatformToggle
                icon={Music2}
                name="TikTok"
                account={tt}
                selected={selectedTt === tt?.id}
                onToggle={() => setSelectedTt(selectedTt === tt?.id ? null : tt?.id || null)}
              />
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="text-base">4. Quando</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <Input
                type="datetime-local"
                value={scheduledFor}
                onChange={(e) => setScheduledFor(e.target.value)}
              />
              <p className="text-xs text-muted-foreground">
                Deixa vazio pra publicar agora.
              </p>
            </CardContent>
          </Card>

          <Button
            onClick={publish}
            disabled={publishing || !uploadedUrl || !caption}
            size="lg"
            className="w-full"
          >
            {publishing ? (
              <>
                <Loader2 className="h-4 w-4 mr-2 animate-spin" />
                Publicando...
              </>
            ) : (
              <>
                <Send className="h-4 w-4 mr-2" />
                {scheduledFor ? 'Agendar' : 'Publicar agora'}
              </>
            )}
          </Button>
        </div>
      </div>
    </div>
  );
}

function PlatformToggle({
  icon: Icon,
  name,
  account,
  selected,
  onToggle,
}: {
  icon: any;
  name: string;
  account?: any;
  selected: boolean;
  onToggle: () => void;
}) {
  if (!account) {
    return (
      <div className="flex items-center gap-3 p-3 rounded-md bg-muted/30 opacity-50">
        <Icon className="h-5 w-5" />
        <span className="text-sm">{name} (não conectado)</span>
      </div>
    );
  }
  return (
    <button
      onClick={onToggle}
      className={cn(
        'w-full flex items-center gap-3 p-3 rounded-md border transition',
        selected
          ? 'border-primary bg-primary/5'
          : 'border-border hover:bg-accent/50'
      )}
    >
      <Icon className="h-5 w-5" />
      <div className="flex-1 text-left">
        <p className="text-sm font-medium">{name}</p>
        <p className="text-xs text-muted-foreground">@{account.username}</p>
      </div>
      {selected && <CheckCircle2 className="h-5 w-5 text-primary" />}
    </button>
  );
}
