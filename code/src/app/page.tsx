import Link from "next/link";
import { Card, Placeholder } from "@/components/ui";

export default function Home() {
  return (
    <div className="space-y-8">
      {/* Hero */}
      <section className="overflow-hidden rounded-3xl bg-gradient-to-br from-brand to-[#a30f1a] p-6 text-white sm:p-10">
        <p className="text-sm font-medium uppercase tracking-widest text-white/70">
          Welcome to
        </p>
        <h1 className="mt-2 text-3xl font-extrabold tracking-tight sm:text-5xl">
          Sportilv
        </h1>
        <p className="mt-3 max-w-md text-white/85">
          Your team hub — scores, squad and schedule. Works on web and installs to your phone.
        </p>
        <div className="mt-6 flex flex-wrap gap-3">
          <Link
            href="/matches"
            className="rounded-full bg-white px-5 py-2.5 text-sm font-semibold text-brand transition-transform hover:scale-[1.02]"
          >
            View matches
          </Link>
          <Link
            href="/squad"
            className="rounded-full border border-white/40 px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-white/10"
          >
            Meet the squad
          </Link>
        </div>
      </section>

      {/* Next match */}
      <section>
        <h2 className="mb-3 text-lg font-semibold">Next match</h2>
        <Card className="flex items-center justify-between">
          <div>
            <p className="text-sm text-muted">Sat 6 Jun · 14:00</p>
            <p className="mt-1 text-lg font-semibold">Red Bulls vs Northside CC</p>
            <p className="text-sm text-muted">Home · League T20</p>
          </div>
          <span className="rounded-full bg-brand/10 px-3 py-1 text-sm font-medium text-brand">
            Upcoming
          </span>
        </Card>
      </section>

      {/* Quick stats */}
      <section className="grid grid-cols-2 gap-4 sm:grid-cols-4">
        {[
          { label: "Played", value: "12" },
          { label: "Won", value: "8" },
          { label: "Lost", value: "3" },
          { label: "Table", value: "2nd" },
        ].map((s) => (
          <Card key={s.label} className="text-center">
            <p className="text-2xl font-bold">{s.value}</p>
            <p className="text-sm text-muted">{s.label}</p>
          </Card>
        ))}
      </section>

      {/* Latest */}
      <section>
        <h2 className="mb-3 text-lg font-semibold">Latest</h2>
        <Placeholder label="News & highlights will appear here" />
      </section>
    </div>
  );
}
