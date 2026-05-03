import type { ReactNode } from 'react';
import { Header } from '@/components/layout/Header';
import { Footer } from '@/components/layout/Footer';

export function MainLayout({ children }: { children: ReactNode }) {
  return <><Header /><main className="mx-auto max-w-6xl px-4 py-10">{children}</main><Footer /></>;
}
