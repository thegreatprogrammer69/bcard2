import Link from 'next/link';
import { cn } from '@/lib/utils';
import { type ReactNode } from 'react';

type ButtonProps = {
  href?: string;
  children: ReactNode;
  variant?: 'primary' | 'secondary';
};

export function Button({ href, children, variant = 'primary' }: ButtonProps) {
  const className = cn(
    'inline-flex items-center rounded-lg px-4 py-2 text-sm font-medium transition',
    variant === 'primary'
      ? 'bg-slate-900 text-white hover:bg-slate-700 dark:bg-slate-100 dark:text-slate-900'
      : 'border border-slate-300 hover:bg-slate-100 dark:border-slate-700 dark:hover:bg-slate-800',
  );

  if (href) return <Link href={href} className={className}>{children}</Link>;
  return <button className={className}>{children}</button>;
}
