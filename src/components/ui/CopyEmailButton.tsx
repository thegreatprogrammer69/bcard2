'use client';

type Props = { email: string };

export function CopyEmailButton({ email }: Props) {
  return (
    <button
      className="rounded bg-slate-900 px-4 py-2 text-sm text-white dark:bg-slate-100 dark:text-slate-900"
      onClick={() => navigator.clipboard.writeText(email)}
    >
      Copy email
    </button>
  );
}
