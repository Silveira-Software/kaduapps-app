'use client';

import { useEffect, useState } from 'react';
import { useSearchParams } from 'next/navigation';
import { useSession } from '@/lib/session';
import { useQuery } from '@tanstack/react-query';
import { api } from '@/lib/api';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Check, Loader2, Zap, Crown, Building2 } from 'lucide-react';
import { toast } from 'sonner';

export default function BillingPage() {
  const { session } = useSession();
  const params = useSearchParams();
  const [loading, setLoading] = useState<string | null>(null);

  useEffect(() => {
    if (params.get('upgrade') === 'success') {
      toast.success('Plano ativado! 🎉');
    } else if (params.get('upgrade') === 'canceled') {
      toast.error('Checkout cancelado');
    }
  }, [params]);

  const { data } = useQuery({
    queryKey: ['billing-plans'],
    queryFn: () => api.billing.plans(),
  });

  const plans = data?.plans || {};

  async function upgrade(plan: 'PRO' | 'AGENCY') {
    setLoading(plan);
    try {
      const { url } = await api.billing.checkout(session!.token, plan);
      window.location.href = url;
    } catch (err: any) {
      toast.error(err.message);
      setLoading(null);
    }
  }

  async function openPortal() {
    setLoading('portal');
    try {
      const { url } = await api.billing.portal(session!.token);
      window.location.href = url;
    } catch (err: any) {
      toast.error('Você ainda não tem assinatura ativa');
      setLoading(null);
    }
  }

  const currentPlan = session?.workspace?.plan || 'FREE';

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Plano & Billing</h1>
        <p className="text-muted-foreground mt-2">
          Plano atual: <span className="font-medium text-foreground">{currentPlan}</span>
        </p>
      </div>

      <div className="grid gap-4 md:grid-cols-3">
        <PlanCard
          plan="FREE"
          name="Free"
          price={0}
          icon={Zap}
          features={plans.FREE?.features || []}
          current={currentPlan === 'FREE'}
          loading={false}
        />
        <PlanCard
          plan="PRO"
          name="Pro"
          price={97}
          icon={Crown}
          features={plans.PRO?.features || []}
          current={currentPlan === 'PRO'}
          loading={loading === 'PRO'}
          onUpgrade={() => upgrade('PRO')}
          highlight
        />
        <PlanCard
          plan="AGENCY"
          name="Agency"
          price={297}
          icon={Building2}
          features={plans.AGENCY?.features || []}
          current={currentPlan === 'AGENCY'}
          loading={loading === 'AGENCY'}
          onUpgrade={() => upgrade('AGENCY')}
        />
      </div>

      {currentPlan !== 'FREE' && (
        <Card>
          <CardHeader>
            <CardTitle className="text-base">Gerenciar assinatura</CardTitle>
            <CardDescription>
              Cancele, atualize cartão ou veja faturas no portal da Stripe.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <Button onClick={openPortal} disabled={loading === 'portal'} variant="outline">
              {loading === 'portal' && <Loader2 className="h-4 w-4 mr-2 animate-spin" />}
              Abrir portal Stripe
            </Button>
          </CardContent>
        </Card>
      )}
    </div>
  );
}

function PlanCard({
  plan,
  name,
  price,
  icon: Icon,
  features,
  current,
  highlight,
  loading,
  onUpgrade,
}: {
  plan: string;
  name: string;
  price: number;
  icon: any;
  features: string[];
  current: boolean;
  highlight?: boolean;
  loading: boolean;
  onUpgrade?: () => void;
}) {
  return (
    <Card
      className={highlight ? 'border-primary/40 shadow-lg shadow-primary/10' : ''}
    >
      <CardHeader>
        <div className="flex items-center justify-between">
          <Icon className="h-6 w-6" />
          {highlight && (
            <span className="text-[10px] font-mono px-2 py-1 rounded bg-primary/10 text-primary">
              MAIS POPULAR
            </span>
          )}
        </div>
        <CardTitle>{name}</CardTitle>
        <div className="flex items-baseline gap-1">
          <span className="text-3xl font-bold">R$ {price}</span>
          {price > 0 && <span className="text-sm text-muted-foreground">/mês</span>}
        </div>
      </CardHeader>
      <CardContent className="space-y-4">
        <ul className="space-y-2">
          {features.map((f) => (
            <li key={f} className="flex items-start gap-2 text-sm">
              <Check className="h-4 w-4 text-green-500 mt-0.5 shrink-0" />
              <span>{f}</span>
            </li>
          ))}
        </ul>
        {current ? (
          <Button disabled className="w-full">
            Plano atual
          </Button>
        ) : plan === 'FREE' ? (
          <Button disabled variant="outline" className="w-full">
            Grátis
          </Button>
        ) : (
          <Button onClick={onUpgrade} disabled={loading} className="w-full">
            {loading && <Loader2 className="h-4 w-4 mr-2 animate-spin" />}
            Fazer upgrade
          </Button>
        )}
      </CardContent>
    </Card>
  );
}
