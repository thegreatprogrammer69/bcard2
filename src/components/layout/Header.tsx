'use client';
import Link from 'next/link';
import { useState } from 'react';
import { ThemeToggle } from '@/components/ui/ThemeToggle';

const links = [
  ['/', 'Home'],
  ['/about', 'About'],
  ['/projects', 'Projects'],
  ['/experience', 'Experience'],
  ['/skills', 'Skills'],
  ['/blog', 'Blog'],
  ['/contacts', 'Contacts'],
] as const;

export function Header() {
  const [open, setOpen] = useState(false);
  return (
    <header className="sticky top-0 z-40 border-b bg-white/90 backdrop-blur dark:bg-slate-950/90">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3">
        <Link href="/" className="font-semibold">Vladislav</Link>
        <button className="md:hidden" onClick={() => setOpen((v) => !v)}>☰</button>
        <nav className="hidden gap-4 md:flex">{links.map(([href, label]) => <Link key={href} href={href}>{label}</Link>)}</nav>
        <ThemeToggle />
      </div>
      {open ? <nav className="grid gap-2 px-4 pb-4 md:hidden">{links.map(([href, label]) => <Link key={href} href={href}>{label}</Link>)}</nav> : null}
    </header>
  );
}
