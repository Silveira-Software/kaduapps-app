'use client';

import { useState } from 'react';
import { useSession } from '@/lib/session';
import { api } from '@/lib/api';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Sparkles, Loader2, Copy, CheckCheck } from 'lucide-react';
import { toast } from 'sonner';

type Tab = 'script' | 'caption' | 'dm';

export default function AIPage() {
  const [tab, setTab] = useState<Tab>('script');

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold tracking-tight flex items-center gap-2">
          <Sparkles className="h-7 w-7" />
          IA Claude
        </h1>
        <p className="text-muted-foreground mt-2">
          Gere roteiros, captions e respostas de DM com Claude Opus 4.7.
        </p>
      </div>

      <div className="flex gap-2 border-b">
        <TabButton active={tab === 'script'} onClick={() => setTab('script')}>
          Roteiro de Reels
        </TabButton>
        <TabButton active={tab === 'caption'} onClick={() => setTab('caption')}>
          Caption + hashtags
        </TabButton>
        <TabButton active={tab === 'dm'} onClick={() => setTab('dm')}>
          Resposta de DM
        </TabButton>
      </div>

      {tab === 'script' && <ScriptForm />}
      {tab === 'caption' && <CaptionForm />}
      {tab === 'dm' && <DMForm />}
    </div>
  );
}

function TabButton({
  active,
  onClick,
  children,
}: {
  active: boolean;
  onClick: () => void;
  children: React.ReactNode;
}) {
  return (
    <button
      onClick={onClick}
      className={`px-4 py-2 text-sm font-medium border-b-2 transition-colors ${
        active
          ? 'border-primary text-foreground'
          : 'border-transparent text-muted-foreground hover:text-foreground'
      }`}
    >
      {children}
    </button>
  );
}

function ScriptForm() {
  const { session } = useSession();
  const [topic, setTopic] = useState('');
  const [context, setContext] = useState('');
  const [result, setResult] = useState('');
  const [loading, setLoading] = useState(false);

  async function onGenerate(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    try {
      const res = await api.ai.script(session!.token, topic, context || undefined);
      setResult(res.script);
    } catch (err: any) {
      toast.error(err.message);
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="grid gap-6 md:grid-cols-2">
      <Card>
        <CardHeader>
          <CardTitle>Tópico do vídeo</CardTitle>
          <CardDescription>O que você quer que o Reels mostre.</CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={onGenerate} className="space-y-3">
            <Input
              placeholder="Ex: como criei meu próprio gateway de pagamento"
              value={topic}
              onChange={(e) => setTopic(e.target.value)}
              required
            />
            <Textarea
              placeholder="Contexto opcional (público, gancho específico, etc)"
              value={context}
              onChange={(e) => setContext(e.target.value)}
              rows={4}
            />
            <Button type="submit" disabled={loading || !topic} className="w-full">
              {loading ? <Loader2 className="h-4 w-4 mr-2 animate-spin" /> : <Sparkles className="h-4 w-4 mr-2" />}
              Gerar roteiro
            </Button>
          </form>
        </CardContent>
      </Card>

      <ResultCard title="Roteiro" content={result} />
    </div>
  );
}

function CaptionForm() {
  const { session } = useSession();
  const [topic, setTopic] = useState('');
  const [niche, setNiche] = useState('tecnologia, IA, dev BR');
  const [result, setResult] = useState('');
  const [loading, setLoading] = useState(false);

  async function onGenerate(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    try {
      const res = await api.ai.caption(session!.token, topic, niche || undefined);
      setResult(res.caption);
    } catch (err: any) {
      toast.error(err.message);
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="grid gap-6 md:grid-cols-2">
      <Card>
        <CardHeader>
          <CardTitle>Tópico do post</CardTitle>
        </CardHeader>
        <CardContent>
          <form onSubmit={onGenerate} className="space-y-3">
            <Input
              placeholder="Ex: mostrei meu setup de dev BR"
              value={topic}
              onChange={(e) => setTopic(e.target.value)}
              required
            />
            <Input
              placeholder="Nicho"
              value={niche}
              onChange={(e) => setNiche(e.target.value)}
            />
            <Button type="submit" disabled={loading || !topic} className="w-full">
              {loading ? <Loader2 className="h-4 w-4 mr-2 animate-spin" /> : <Sparkles className="h-4 w-4 mr-2" />}
              Gerar caption
            </Button>
          </form>
        </CardContent>
      </Card>

      <ResultCard title="Caption" content={result} />
    </div>
  );
}

function DMForm() {
  const { session } = useSession();
  const [msg, setMsg] = useState('');
  const [ctx, setCtx] = useState('Sou dev de IA, construo SaaS e ensino programação no Instagram.');
  const [cta, setCta] = useState('');
  const [result, setResult] = useState('');
  const [loading, setLoading] = useState(false);

  async function onGenerate(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    try {
      const res = await api.ai.dmReply(session!.token, {
        incomingMessage: msg,
        creatorContext: ctx,
        ctaUrl: cta || undefined,
      });
      setResult(res.reply);
    } catch (err: any) {
      toast.error(err.message);
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="grid gap-6 md:grid-cols-2">
      <Card>
        <CardHeader>
          <CardTitle>Simular resposta de DM</CardTitle>
          <CardDescription>Use isso pra testar templates antes de ativar automação.</CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={onGenerate} className="space-y-3">
            <Textarea
              placeholder="Mensagem que a pessoa mandou..."
              value={msg}
              onChange={(e) => setMsg(e.target.value)}
              rows={3}
              required
            />
            <Textarea
              placeholder="Contexto sobre você"
              value={ctx}
              onChange={(e) => setCtx(e.target.value)}
              rows={2}
            />
            <Input
              placeholder="CTA opcional (link curso, agendamento, etc)"
              value={cta}
              onChange={(e) => setCta(e.target.value)}
            />
            <Button type="submit" disabled={loading || !msg} className="w-full">
              {loading ? <Loader2 className="h-4 w-4 mr-2 animate-spin" /> : <Sparkles className="h-4 w-4 mr-2" />}
              Gerar resposta
            </Button>
          </form>
        </CardContent>
      </Card>

      <ResultCard title="Resposta" content={result} />
    </div>
  );
}

function ResultCard({ title, content }: { title: string; content: string }) {
  const [copied, setCopied] = useState(false);

  function copy() {
    navigator.clipboard.writeText(content);
    setCopied(true);
    toast.success('Copiado!');
    setTimeout(() => setCopied(false), 2000);
  }

  return (
    <Card>
      <CardHeader>
        <div className="flex items-center justify-between">
          <CardTitle>{title}</CardTitle>
          {content && (
            <Button variant="ghost" size="sm" onClick={copy}>
              {copied ? <CheckCheck className="h-4 w-4" /> : <Copy className="h-4 w-4" />}
            </Button>
          )}
        </div>
      </CardHeader>
      <CardContent>
        {content ? (
          <pre className="whitespace-pre-wrap text-sm leading-relaxed font-sans">{content}</pre>
        ) : (
          <p className="text-sm text-muted-foreground">O resultado aparece aqui.</p>
        )}
      </CardContent>
    </Card>
  );
}
