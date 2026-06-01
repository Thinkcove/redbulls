import type { Metadata } from "next";
import { Card, PageHeader } from "@/components/ui";

export const metadata: Metadata = { title: "Squad" };

const squad = [
  { name: "A. Sharma", role: "Captain · All-rounder" },
  { name: "J. Okafor", role: "Opening batter" },
  { name: "L. Fernandez", role: "Wicket-keeper" },
  { name: "M. Patel", role: "Fast bowler" },
  { name: "R. Singh", role: "Spinner" },
  { name: "T. Williams", role: "Middle order" },
];

function initials(name: string) {
  return name
    .split(/[\s.]+/)
    .filter(Boolean)
    .map((p) => p[0])
    .slice(0, 2)
    .join("")
    .toUpperCase();
}

export default function SquadPage() {
  return (
    <div>
      <PageHeader title="Squad" subtitle="The Red Bulls roster" />
      <ul className="grid grid-cols-1 gap-3 sm:grid-cols-2">
        {squad.map((p) => (
          <li key={p.name}>
            <Card className="flex items-center gap-4">
              <span className="grid h-12 w-12 shrink-0 place-items-center rounded-full bg-brand/10 font-semibold text-brand">
                {initials(p.name)}
              </span>
              <div>
                <p className="font-semibold">{p.name}</p>
                <p className="text-sm text-muted">{p.role}</p>
              </div>
            </Card>
          </li>
        ))}
      </ul>
    </div>
  );
}
