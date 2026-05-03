'use client';

import { useState } from 'react';

export function CopyEmailButton({ email }: { email: string }) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    await navigator.clipboard.writeText(email);
    setCopied(true);
    setTimeout(() => setCopied(false), 1500);
  };

  return <button onClick={handleCopy} className="rounded-lg border px-4 py-2 text-sm">{copied ? 'Copied!' : 'Copy email'}</button>;
}
