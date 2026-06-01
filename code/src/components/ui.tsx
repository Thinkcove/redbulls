import type { ReactNode } from "react";

export function PageHeader({ title, subtitle }: { title: string; subtitle?: string }) {
  return (
    <header className="mb-6">
      <h1 className="text-2xl font-bold tracking-tight sm:text-3xl">{title}</h1>
      {subtitle ? <p className="mt-1 text-muted">{subtitle}</p> : null}
    </header>
  );
}

export function Card({
  children,
  className = "",
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <div className={`rounded-2xl border border-line bg-card p-5 ${className}`}>{children}</div>
  );
}

/** Dashed placeholder block for not-yet-built sections. */
export function Placeholder({ label }: { label: string }) {
  return (
    <div className="grid place-items-center rounded-2xl border border-dashed border-line py-12 text-sm text-muted">
      {label}
    </div>
  );
}
