'use client';

import Link from 'next/link';
import { useState } from 'react';
import { ThemeToggle } from '@/components/ui/ThemeToggle';

const links = [
  ['Home', '/'],
  ['About', '/about'],
  ['Projects', '/projects'],
  ['Experience', '/experience'],
  ['Skills', '/skills'],
  ['Blog', '/blog'],
  ['Contacts', '/contacts'],
] as const;

export function Header() {
  const [open, setOpen] = useState(false);
  return <header className="sticky top-0 z-20 border-b bg-white/90 backdrop-blur dark:bg-slate-950/90"><div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3"><Link href="/" className="font-semibold">Vladislav</Link><nav className="hidden gap-4 md:flex">{links.map(([l,h])=><Link key={h} href={h} className="text-sm">{l}</Link>)}</nav><div className="flex items-center gap-2"><button className="md:hidden" onClick={()=>setOpen((v)=>!v)}>☰</button><ThemeToggle/></div></div>{open?<nav className="space-y-2 border-t p-4 md:hidden">{links.map(([l,h])=><Link key={h} href={h} className="block text-sm">{l}</Link>)}</nav>:null}</header>;
}
