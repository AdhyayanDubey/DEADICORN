import { createFileRoute, Link } from "@tanstack/react-router";
import { STARTUPS, INDUSTRIES } from "@/data/startups";
import { Tombstone } from "@/components/deadicorn/tombstone";
import { useState, useMemo } from "react";

export const Route = createFileRoute("/explore")({
  head: () => ({
    meta: [
      { title: "Ecosystem — Deadicorn" },
      {
        name: "description",
        content:
          "Browse the full graveyard of failed startups by industry, era, and cause of death.",
      },
      { property: "og:title", content: "Ecosystem — Deadicorn" },
    ],
  }),
  component: Explore,
});

function Explore() {
  const [industry, setIndustry] = useState<string>("All");
  const [q, setQ] = useState("");
  const list = useMemo(() => {
    return STARTUPS.filter(
      (s) =>
        (industry === "All" || s.industry === industry) &&
        (!q || s.name.toLowerCase().includes(q.toLowerCase())),
    );
  }, [industry, q]);
  return (
    <div className="mx-auto max-w-[1400px] px-6 pt-16 pb-24">
      <div className="text-[11px] font-mono uppercase tracking-[0.25em] text-muted-foreground">
        <span className="mr-2 inline-block size-1.5 rounded-full bg-gradient-primary align-middle" />
        Ecosystem
      </div>
      <h1 className="mt-3 text-[clamp(2rem,5vw,4rem)] font-semibold tracking-tight leading-[1]">
        The full <span className="text-gradient">deadicorn</span> directory.
      </h1>
      <div className="mt-8 flex flex-wrap items-center gap-3">
        <input
          value={q}
          onChange={(e) => setQ(e.target.value)}
          placeholder="Filter by name…"
          className="rounded-lg border border-white/[0.08] bg-white/[0.02] px-3 py-2 text-sm outline-none focus:border-white/[0.15] w-64"
        />
        <select
          value={industry}
          onChange={(e) => setIndustry(e.target.value)}
          className="rounded-lg border border-white/[0.08] bg-white/[0.02] px-3 py-2 text-sm outline-none"
        >
          <option>All</option>
          {INDUSTRIES.map((i) => (
            <option key={i}>{i}</option>
          ))}
        </select>
        <div className="ml-auto font-mono text-xs text-muted-foreground">{list.length} results</div>
      </div>
      <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {list.map((s) => (
          <Tombstone key={s.slug} s={s} />
        ))}
      </div>
      <div className="mt-12 text-center">
        <Link to="/" className="text-sm text-muted-foreground hover:text-foreground">
          ← Back home
        </Link>
      </div>
    </div>
  );
}
