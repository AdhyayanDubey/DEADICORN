import { createFileRoute } from "@tanstack/react-router";
import { STARTUPS, ALL_REASONS, INDUSTRIES } from "@/data/startups";
import { useMemo } from "react";

export const Route = createFileRoute("/lab")({
  head: () => ({
    meta: [
      { title: "Failure Lab — Deadicorn" },
      { name: "description", content: "Analytics and intelligence on what kills startups." },
      { property: "og:title", content: "Failure Lab — Deadicorn" },
    ],
  }),
  component: Lab,
});

function Lab() {
  const reasonCounts = useMemo(() => {
    const m = new Map<string, number>();
    STARTUPS.forEach((s) => s.failureReasons.forEach((r) => m.set(r, (m.get(r) ?? 0) + 1)));
    return Array.from(m.entries()).sort((a, b) => b[1] - a[1]);
  }, []);
  const indCounts = useMemo(() => {
    const m = new Map<string, number>();
    STARTUPS.forEach((s) => m.set(s.industry, (m.get(s.industry) ?? 0) + 1));
    return Array.from(m.entries()).sort((a, b) => b[1] - a[1]);
  }, []);
  const lifespans = useMemo(
    () => STARTUPS.map((s) => ({ name: s.name, life: s.shutdown - s.founded, funding: s.funding })),
    [],
  );
  const maxR = Math.max(...reasonCounts.map((r) => r[1]));
  const maxI = Math.max(...indCounts.map((r) => r[1]));
  return (
    <div className="mx-auto max-w-[1400px] px-6 pt-16 pb-24">
      <div className="text-[11px] font-mono uppercase tracking-[0.25em] text-muted-foreground">
        <span className="mr-2 inline-block size-1.5 rounded-full bg-gradient-primary align-middle" />
        Failure Lab
      </div>
      <h1 className="mt-3 text-[clamp(2rem,5vw,4rem)] font-semibold tracking-tight leading-[1]">
        Intelligence on <span className="text-gradient">how startups die.</span>
      </h1>
      <div className="mt-12 grid gap-4 lg:grid-cols-[1.4fr_1fr]">
        <Panel title="Most common failure reasons" sub={`${reasonCounts.length} patterns observed`}>
          <ul className="space-y-2.5 mt-4">
            {reasonCounts.slice(0, 12).map(([r, c]) => (
              <li key={r} className="flex items-center gap-3 text-sm">
                <span className="w-44 truncate text-muted-foreground">{r}</span>
                <div className="flex-1 h-1.5 rounded-full bg-white/[0.05] overflow-hidden">
                  <div
                    className="h-full bg-gradient-primary"
                    style={{ width: `${(c / maxR) * 100}%` }}
                  />
                </div>
                <span className="font-mono w-8 text-right text-xs">{c}</span>
              </li>
            ))}
          </ul>
        </Panel>
        <Panel title="Industry distribution" sub={`${INDUSTRIES.length} sectors in the morgue`}>
          <div className="mt-4 grid grid-cols-2 gap-x-4 gap-y-2 text-sm">
            {indCounts.slice(0, 14).map(([i, c]) => (
              <div key={i} className="flex items-center gap-2">
                <span
                  className="size-2 rounded-full"
                  style={{ background: `hsl(${(i.charCodeAt(0) * 17) % 360} 75% 62%)` }}
                />
                <span className="flex-1 truncate text-muted-foreground">{i}</span>
                <span className="font-mono text-xs">{c}</span>
                <div className="w-12 h-1 rounded-full bg-white/[0.05] overflow-hidden">
                  <div
                    className="h-full bg-gradient-primary"
                    style={{ width: `${(c / maxI) * 100}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </Panel>
        <Panel title="Funding vs lifespan" sub="each dot is a tombstone">
          <FundingScatter data={lifespans} />
        </Panel>
        <Panel title="Reason clusters" sub="all observed patterns">
          <div className="mt-4 flex flex-wrap gap-1.5">
            {ALL_REASONS.map((r) => (
              <span
                key={r}
                className="rounded-full border border-white/[0.08] bg-white/[0.02] px-2.5 py-1 text-xs text-muted-foreground"
              >
                {r}
              </span>
            ))}
          </div>
        </Panel>
      </div>
    </div>
  );
}

function Panel({
  title,
  sub,
  children,
}: {
  title: string;
  sub?: string;
  children: React.ReactNode;
}) {
  return (
    <div className="rounded-2xl border border-white/[0.06] bg-[#0E0E12]/80 p-5">
      <div className="flex items-start justify-between">
        <div>
          <div className="text-[10px] uppercase tracking-[0.2em] text-muted-foreground">
            {title}
          </div>
        </div>
        {sub && <div className="font-mono text-[10px] text-muted-foreground">{sub}</div>}
      </div>
      {children}
    </div>
  );
}

function FundingScatter({ data }: { data: { name: string; life: number; funding: number }[] }) {
  const w = 560,
    h = 280;
  const maxLife = Math.max(...data.map((d) => d.life), 25);
  const maxFund = Math.max(...data.map((d) => d.funding), 100);
  return (
    <svg viewBox={`0 0 ${w} ${h}`} className="mt-4 w-full h-auto">
      <defs>
        <radialGradient id="dot">
          <stop offset="0" stopColor="#EC4899" />
          <stop offset="1" stopColor="#8B5CF6" stopOpacity="0.2" />
        </radialGradient>
      </defs>
      {[0.25, 0.5, 0.75, 1].map((t) => (
        <line key={t} x1="0" y1={h - h * t} x2={w} y2={h - h * t} stroke="rgba(255,255,255,0.04)" />
      ))}
      {data.map((d, i) => {
        const x = (d.life / maxLife) * (w - 30) + 15;
        const y = h - 15 - (Math.log10(Math.max(1, d.funding)) / Math.log10(maxFund)) * (h - 30);
        const r = 2 + Math.min(8, Math.log10(Math.max(1, d.funding)) * 1.6);
        return <circle key={i} cx={x} cy={y} r={r} fill="url(#dot)" opacity="0.85" />;
      })}
      <text
        x="6"
        y="14"
        className="fill-muted-foreground"
        fontSize="9"
        style={{ letterSpacing: "0.15em", textTransform: "uppercase" }}
      >
        ↑ funding (log)
      </text>
      <text
        x={w - 6}
        y={h - 4}
        textAnchor="end"
        className="fill-muted-foreground"
        fontSize="9"
        style={{ letterSpacing: "0.15em", textTransform: "uppercase" }}
      >
        lifespan (years) →
      </text>
    </svg>
  );
}
