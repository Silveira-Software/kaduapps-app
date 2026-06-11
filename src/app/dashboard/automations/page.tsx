'use client';

import { useState } from 'react';
import { useSession } from '@/lib/session';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { api } from '@/lib/api';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Zap, MessageCircle, Sparkles, Plus, Trash2, Loader2 } from 'lucide-react';
import { toast } from 'sonner';

export default function AutomationsPage() {
  const { session } = useSession();
  const qc = useQueryClient();
  const [showForm, setShowForm] = useState(false);

  const { data: automationsData } = useQuery({
    queryKey: ['automations'],
    queryFn: () => api.automations.list(session!.token),
    enabled: !!session,
  });

  const { data: accountsData } = useQuery({
    queryKey: ['accounts'],
    queryFn: () => api.accounts.list(session!.token),
    enabled: !!session,
  });

  const automations = automationsData?.automations || [];
  const igAccount = accountsData?.accounts?.find((a) => a.platform === 'INSTAGRAM');

  const toggle = useMutation({
    mutationFn: ({ id, enabled }: { id: string; enabled: boolean }) =>
      api.automations.toggle(session!.token, id, enabled),
    onSuccess: () => qc.invalidateQueries({ queryKey: ['automations'] }),
  });

  return (
    <div className="space-y-8">
      <div className="flex items-start justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight flex items-center gap-2">
            <Zap className="h-7 w-7" />
            Automações
          </h1>
          <p className="text-muted-foreground mt-2">
            Auto-DM por palavra-chave em comentários (oficial Meta).
          </p>
        </div>
        {igAccount && (
          <Button onClick={() => setShowForm((v) => !v)}>
            <Plus className="h-4 w-4 mr-2" />
            Nova automação
          </Button>
        )}
      </div>

      {!igAccount && (
        <Card>
          <CardContent className="py-8 text-center text-sm text-muted-foreground">
            Conecta uma conta Instagram primeiro pra criar automações.
          </CardContent>
        </Card>
      )}

      {showForm && igAccount && (
        <AutomationForm
          igAccountId={igAccount.id}
          onClose={() => setShowForm(false)}
          onCreated={() => {
            setShowForm(false);
            qc.invalidateQueries({ queryKey: ['automations'] });
          }}
        />
      )}

      <div className="space-y-3">
        {automations.map((a: any) => (
          <Card key={a.id}>
            <CardContent className="pt-6">
              <div className="flex items-start justify-between gap-4">
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-2">
                    {a.action.useAI ? (
                      <Sparkles className="h-4 w-4 text-purple-400" />
                    ) : (
                      <MessageCircle className="h-4 w-4 text-blue-400" />
                    )}
                    <span className="font-medium text-sm">
                      {a.action.useAI ? 'IA Claude' : 'Resposta fixa'}
                    </span>
                    <span
                      className={`text-xs px-2 py-0.5 rounded ${
                        a.enabled
                          ? 'bg-green-500/20 text-green-300'
                          : 'bg-gray-500/20 text-gray-400'
                      }`}
                    >
                      {a.enabled ? 'Ativa' : 'Pausada'}
                    </span>
                  </div>
                  <p className="text-sm">
                    <span className="text-muted-foreground">Gatilho: </span>
                    {(a.trigger.keywords as string[]).map((k) => (
                      <code
                        key={k}
                        className="mx-1 px-1.5 py-0.5 bg-muted rounded text-xs"
                      >
                        {k}
                      </code>
                    ))}
                  </p>
                  {a.action.dmText && !a.action.useAI && (
                    <p className="text-sm text-muted-foreground mt-2">
                      DM: "{a.action.dmText}"
                    </p>
                  )}
                </div>
                <div className="flex items-center gap-2">
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => toggle.mutate({ id: a.id, enabled: !a.enabled })}
                  >
                    {a.enabled ? 'Pausar' : 'Ativar'}
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}

function AutomationForm({
  igAccountId,
  onClose,
  onCreated,
}: {
  igAccountId: string;
  onClose: () => void;
  onCreated: () => void;
}) {
  const { session } = useSession();
  const [keywords, setKeywords] = useState('');
  const [useAI, setUseAI] = useState(true);
  const [dmText, setDmText] = useState('');
  const [aiContext, setAiContext] = useState(
    'Sou Carlos do Silveira Software, dev de IA construindo um SaaS pra criadores. Respondo direto, com humor.'
  );
  const [ctaUrl, setCtaUrl] = useState('');
  const [creating, setCreating] = useState(false);

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    setCreating(true);
    try {
      const kws = keywords
        .split(',')
        .map((k) => k.trim())
        .filter(Boolean);
      if (kws.length === 0) {
        toast.error('Coloca pelo menos 1 palavra-chave');
        setCreating(false);
        return;
      }
      await api.automations.create(session!.token, {
        type: 'KEYWORD_TO_DM',
        trigger: { keywords: kws, socialAccountId: igAccountId },
        action: {
          useAI,
          dmText: useAI ? undefined : dmText,
          aiContext: useAI ? aiContext : undefined,
          ctaUrl: ctaUrl || undefined,
          commentReply: useAI ? undefined : 'te chamei no DM!',
        },
      });
      toast.success('Automação criada!');
      onCreated();
    } catch (err: any) {
      toast.error(err.message);
    } finally {
      setCreating(false);
    }
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle>Nova automação</CardTitle>
        <CardDescription>
          Quando alguém comentar uma das palavras-chave, dispara resposta + DM.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <form onSubmit={submit} className="space-y-4">
          <div>
            <label className="text-sm font-medium mb-2 block">
              Palavras-chave (separa por vírgula)
            </label>
            <Input
              placeholder="quero, eu, link, info"
              value={keywords}
              onChange={(e) => setKeywords(e.target.value)}
              required
            />
          </div>

          <div className="flex gap-2 p-1 bg-muted rounded-md">
            <button
              type="button"
              onClick={() => setUseAI(true)}
              className={`flex-1 px-3 py-2 rounded text-sm transition ${
                useAI ? 'bg-background shadow-sm' : ''
              }`}
            >
              <Sparkles className="h-4 w-4 inline mr-2" />
              IA Claude gera resposta
            </button>
            <button
              type="button"
              onClick={() => setUseAI(false)}
              className={`flex-1 px-3 py-2 rounded text-sm transition ${
                !useAI ? 'bg-background shadow-sm' : ''
              }`}
            >
              <MessageCircle className="h-4 w-4 inline mr-2" />
              Texto fixo
            </button>
          </div>

          {useAI ? (
            <div>
              <label className="text-sm font-medium mb-2 block">
                Contexto pra Claude (quem é você)
              </label>
              <Textarea
                value={aiContext}
                onChange={(e) => setAiContext(e.target.value)}
                rows={3}
              />
            </div>
          ) : (
            <div>
              <label className="text-sm font-medium mb-2 block">
                Texto da DM
              </label>
              <Textarea
                placeholder="Oi! vi seu comentário. aqui tá o link que prometi..."
                value={dmText}
                onChange={(e) => setDmText(e.target.value)}
                rows={3}
                required
              />
            </div>
          )}

          <div>
            <label className="text-sm font-medium mb-2 block">
              CTA URL (opcional)
            </label>
            <Input
              type="url"
              placeholder="https://silveirastack.com.br/curso"
              value={ctaUrl}
              onChange={(e) => setCtaUrl(e.target.value)}
            />
          </div>

          <div className="flex gap-2 pt-2">
            <Button type="button" variant="outline" onClick={onClose}>
              Cancelar
            </Button>
            <Button type="submit" disabled={creating} className="flex-1">
              {creating && <Loader2 className="h-4 w-4 mr-2 animate-spin" />}
              Criar automação
            </Button>
          </div>
        </form>
      </CardContent>
    </Card>
  );
}
