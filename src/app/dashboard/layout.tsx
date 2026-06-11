'use client';

import { useEffect } from 'react';
import { useRouter, usePathname } from 'next/navigation';
import Link from 'next/link';
import { useSession } from '@/lib/session';
import { cn } from '@/lib/utils';
import {
  LayoutDashboard,
  Link2,
  FileVideo,
  Sparkles,
  Zap,
  Settings,
  LogOut,
  Loader2,
  TrendingUp,
  CreditCard,
} from 'lucide-react';
import { Button } from '@/components/ui/button';

const nav = [
  { href: '/dashboard', label: 'Visão geral', icon: LayoutDashboard },
  { href: '/dashboard/accounts', label: 'Contas conectadas', icon: Link2 },
  { href: '/dashboard/posts', label: 'Posts', icon: FileVideo },
  { href: '/dashboard/insights', label: 'Insights', icon: TrendingUp },
  { href: '/dashboard/ai', label: 'IA Claude', icon: Sparkles },
  { href: '/dashboard/automations', label: 'Automações', icon: Zap },
  { href: '/dashboard/billing', label: 'Plano & Billing', icon: CreditCard },
  { href: '/dashboard/settings', label: 'API & Tokens', icon: Settings },
];

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  const { session, loading, setSession } = useSession();
  const router = useRouter();
  const pathname = usePathname();

  useEffect(() => {
    if (!loading && !session) router.replace('/login');
  }, [session, loading, router]);

  if (loading || !session) {
    return (
      <div className="flex h-screen items-center justify-center">
        <Loader2 className="h-8 w-8 animate-spin text-muted-foreground" />
      </div>
    );
  }

  return (
    <div className="flex min-h-screen">
      <aside className="w-64 border-r bg-card flex flex-col">
        <div className="px-6 py-5 border-b">
          <h1 className="font-semibold text-lg">Silveira Stack</h1>
          <p className="text-xs text-muted-foreground mt-0.5">{session.workspace.name}</p>
        </div>
        <nav className="flex-1 p-3 space-y-1">
          {nav.map((item) => {
            const Icon = item.icon;
            const active = pathname === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  'flex items-center gap-3 rounded-md px-3 py-2 text-sm transition-colors',
                  active
                    ? 'bg-accent text-accent-foreground font-medium'
                    : 'text-muted-foreground hover:bg-accent hover:text-foreground'
                )}
              >
                <Icon className="h-4 w-4" />
                {item.label}
              </Link>
            );
          })}
        </nav>
        <div className="p-3 border-t">
          <div className="px-3 py-2 mb-2">
            <p className="text-sm font-medium truncate">{session.user.name || session.user.email}</p>
            <p className="text-xs text-muted-foreground truncate">{session.user.email}</p>
          </div>
          <Button
            variant="ghost"
            size="sm"
            className="w-full justify-start"
            onClick={() => { setSession(null); router.push('/login'); }}
          >
            <LogOut className="h-4 w-4 mr-2" />
            Sair
          </Button>
        </div>
      </aside>
      <main className="flex-1 overflow-auto">
        <div className="p-8 max-w-6xl mx-auto">{children}</div>
      </main>
    </div>
  );
}
