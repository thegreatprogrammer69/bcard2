'use client';

export function CopyEmailButton({ email }: { email: string }) {
  return <button className="rounded-md border px-3 py-2 text-sm" onClick={() => navigator.clipboard.writeText(email)}>Copy email</button>;
}
