import './globals.css';
import type { Metadata } from 'next';
import { SessionProvider } from '@/lib/session';
import { QueryProvider } from '@/lib/query';
import { Toaster } from 'sonner';

export const metadata: Metadata = {
  title: 'Silveira Stack',
  description: 'Gestão Instagram + TikTok com Claude AI',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="pt-BR" className="dark">
      <body>
        <QueryProvider>
          <SessionProvider>{children}</SessionProvider>
        </QueryProvider>
        <Toaster theme="dark" position="top-right" />
      </body>
    </html>
  );
}
