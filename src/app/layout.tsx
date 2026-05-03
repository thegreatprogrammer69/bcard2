import type { Metadata } from 'next';
import '@/styles/globals.css';
import { MainLayout } from '@/components/layout/MainLayout';

export const metadata: Metadata = {
  title: 'Vladislav Portfolio',
  description: 'Developer, administrator and lifelong computer enthusiast.',
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body><MainLayout>{children}</MainLayout></body></html>;
}
