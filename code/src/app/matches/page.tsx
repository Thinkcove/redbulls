import type { Metadata } from "next";
import { Card, PageHeader } from "@/components/ui";

export const metadata: Metadata = { title: "Matches" };

const matches = [
  { date: "Sat 6 Jun", opp: "Northside CC", venue: "Home", status: "Upcoming", result: "" },
  { date: "Sat 30 May", opp: "Harbour XI", venue: "Away", status: "Won", result: "by 6 wkts" },
  { date: "Sat 23 May", opp: "City Strikers", venue: "Home", status: "Lost", result: "by 14 runs" },
];

const tone: Record<string, string> = {
  Upcoming: "bg-brand/10 text-brand",
  Won: "bg-emerald-500/10 text-emerald-600 dark:text-emerald-400",
  Lost: "bg-foreground/5 text-muted",
};

export default function MatchesPage() {
  return (
    <div>
      <PageHeader title="Matches" subtitle="Fixtures and recent results" />
      <ul className="space-y-3">
        {matches.map((m) => (
          <li key={`${m.date}-${m.opp}`}>
            <Card className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted">{m.date}</p>
                <p className="mt-1 font-semibold">Red Bulls vs {m.opp}</p>
                <p className="text-sm text-muted">
                  {m.venue}
                  {m.result ? ` · ${m.result}` : ""}
                </p>
              </div>
              <span className={`rounded-full px-3 py-1 text-sm font-medium ${tone[m.status]}`}>
                {m.status}
              </span>
            </Card>
          </li>
        ))}
      </ul>
    </div>
  );
}
