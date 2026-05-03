import Link from 'next/link';
import { cn } from '@/lib/utils';
import type { ReactNode } from 'react';

type ButtonProps = {
  href?: string;
  children: ReactNode;
  className?: string;
};

export function Button({ href, children, className }: ButtonProps) {
  const base = cn('inline-flex rounded-lg border px-4 py-2 text-sm font-medium transition hover:-translate-y-0.5', className);
  return href ? <Link href={href} className={base}>{children}</Link> : <button className={base}>{children}</button>;
}
