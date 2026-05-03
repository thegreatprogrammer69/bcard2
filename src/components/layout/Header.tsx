'use client';
import Link from 'next/link';
import { useState } from 'react';
import { ThemeToggle } from '@/src/components/ui/ThemeToggle';

const links = ['about', 'projects', 'experience', 'skills', 'blog', 'contacts'];

export function Header() {
  const [open, setOpen] = useState(false);
  return (
    <header className="sticky top-0 z-50 border-b bg-white/90 backdrop-blur dark:bg-slate-950/90">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3">
        <Link href="/" className="font-semibold">Vladislav</Link>
        <button className="md:hidden" onClick={() => setOpen((v) => !v)}>☰</button>
        <nav className="hidden items-center gap-4 md:flex">
          <Link href="/">Home</Link>
          {links.map((l) => <Link key={l} href={`/${l}`}>{l[0].toUpperCase() + l.slice(1)}</Link>)}
          <ThemeToggle />
        </nav>
      </div>
      {open ? <div className="space-y-2 border-t p-4 md:hidden">{links.map((l) => <Link key={l} className="block" href={`/${l}`}>{l}</Link>)}<ThemeToggle /></div> : null}
    </header>
  );
}
