import type { Metadata } from "next";
import { Card, PageHeader } from "@/components/ui";

export const metadata: Metadata = { title: "More" };

const links = [
  { label: "Standings", hint: "League table" },
  { label: "Statistics", hint: "Batting & bowling averages" },
  { label: "Notifications", hint: "Match reminders" },
  { label: "About", hint: "Club info & contact" },
];

export default function MorePage() {
  return (
    <div>
      <PageHeader title="More" subtitle="Everything else" />
      <Card className="divide-y divide-line p-0">
        {links.map((l) => (
          <button
            key={l.label}
            type="button"
            className="flex w-full items-center justify-between px-5 py-4 text-left transition-colors hover:bg-foreground/5"
          >
            <span>
              <span className="block font-medium">{l.label}</span>
              <span className="block text-sm text-muted">{l.hint}</span>
            </span>
            <span aria-hidden className="text-muted">
              ›
            </span>
          </button>
        ))}
      </Card>
    </div>
  );
}
