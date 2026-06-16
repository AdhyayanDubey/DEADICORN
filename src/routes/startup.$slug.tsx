import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { getStartup, relatedStartups, type Startup } from "@/data/startups";
import { Tombstone, Monogram } from "@/components/deadicorn/tombstone";

export const Route = createFileRoute("/startup/$slug")({
  head: ({ params }) => {
    const s = getStartup(params.slug);
    return {
      meta: [
        { title: s ? `${s.name} — Deadicorn` : "Tombstone — Deadicorn" },
        { name: "description", content: s?.epitaph ?? "A startup that didn't survive." },
        { property: "og:title", content: s ? `${s.name} — Deadicorn` : "Tombstone — Deadicorn" },
        { property: "og:description", content: s?.epitaph ?? "" },
      ],
    };
  },
  loader: ({ params }) => {
    const s = getStartup(params.slug);
    if (!s) throw notFound();
    return { s };
  },
  component: StartupPage,
  notFoundComponent: () => (
    <div className="mx-auto max-w-2xl px-6 py-32 text-center">
      <div className="text-[10px] uppercase tracking-[0.2em] text-muted-foreground">
        404 · grave not found
      </div>
      <h1 className="mt-3 text-3xl font-semibold">This tombstone has no name.</h1>
      <Link
        to="/explore"
        className="mt-6 inline-block rounded-lg bg-gradient-primary px-4 py-2 text-sm text-white"
      >
        Back to ecosystem
      </Link>
    </div>
  ),
  errorComponent: ({ reset }) => (
    <div className="mx-auto max-w-2xl px-6 py-32 text-center">
      <h1 className="text-3xl font-semibold">Something disturbed the grave.</h1>
      <button onClick={() => reset()} className="mt-4 rounded-lg bg-white/[0.05] px-4 py-2 text-sm">
        Try again
      </button>
    </div>
  ),
});

function StartupPage() {
  const { s } = Route.useLoaderData() as { s: Startup };
  const related = relatedStartups(s, 4);
  const dnaKeys = Object.keys(s.failureDNA) as (keyof typeof s.failureDNA)[];
  const riskValues = Object.values(s.risk) as number[];
  const score = Math.round(riskValues.reduce((a, b) => a + b, 0) / riskValues.length);

  return (
    <div className="relative">
      {/* Hero */}
      <section className="relative mx-auto max-w-[1400px] px-6 pt-16 pb-12">
        <Link to="/explore" className="text-xs text-muted-foreground hover:text-foreground">
          ← Ecosystem
        </Link>
        <div className="mt-6 flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div className="flex items-start gap-5">
            <Monogram name={s.name} size={64} />
            <div>
              <div className="font-mono text-[11px] uppercase tracking-[0.2em] text-muted-foreground">
                {s.industry} · {s.hq} · {s.founded}—{s.shutdown}
              </div>
              <h1 className="mt-2 text-[clamp(2.4rem,6vw,5rem)] font-semibold tracking-[-0.02em] leading-[0.95]">
                {s.name}
              </h1>
              <p className="mt-2 max-w-2xl text-[15px] text-muted-foreground italic">
                "{s.epitaph}"
              </p>
            </div>
          </div>
          <div className="grid grid-cols-3 gap-3 md:gap-6 min-w-[280px]">
            <Kpi
              label="Raised"
              value={s.funding >= 1000 ? `$${(s.funding / 1000).toFixed(1)}B` : `$${s.funding}M`}
            />
            <Kpi label="Peak HC" value={`${s.employeesPeak}`} />
            <Kpi label="Lifespan" value={`${s.shutdown - s.founded}y`} />
          </div>
        </div>
      </section>

      {/* Story / Model */}
      <section className="mx-auto max-w-[1400px] px-6 pb-12 grid gap-6 lg:grid-cols-[1.4fr_1fr]">
        <Card title="The story">
          <p className="text-[15px] leading-relaxed text-foreground/90">{s.story}</p>
          <div className="mt-6 grid gap-4 sm:grid-cols-2">
            <div>
              <div className="text-[10px] uppercase tracking-[0.15em] text-muted-foreground">
                Peak
              </div>
              <p className="mt-1 text-sm text-foreground/90">{s.peak}</p>
            </div>
            <div>
              <div className="text-[10px] uppercase tracking-[0.15em] text-muted-foreground">
                Decline
              </div>
              <p className="mt-1 text-sm text-foreground/90">{s.decline}</p>
            </div>
          </div>
        </Card>
        <Card title="Business model">
          <p className="text-sm text-foreground/90">{s.businessModel}</p>
          <div className="mt-6 text-[10px] uppercase tracking-[0.15em] text-muted-foreground">
            Founders
          </div>
          <div className="mt-2 text-sm">{s.founders.length ? s.founders.join(" · ") : "—"}</div>
        </Card>
      </section>

      {/* Failure DNA */}
      <section className="mx-auto max-w-[1400px] px-6 pb-12">
        <Card title="Failure DNA" sub="Eight strands of collapse, 0–100">
          <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {dnaKeys.map((k) => {
              const v = s.failureDNA[k];
              return (
                <div
                  key={k}
                  className="relative overflow-hidden rounded-xl border border-white/[0.06] bg-white/[0.02] p-4"
                >
                  <div className="text-[10px] uppercase tracking-[0.15em] text-muted-foreground">
                    {k}
                  </div>
                  <div className="mt-2 flex items-end justify-between">
                    <div className="font-display text-2xl font-semibold">
                      <span style={{ color: `hsl(${280 - v * 1.4} 80% 65%)` }}>{v}</span>
                    </div>
                    <div className="font-mono text-[10px] text-muted-foreground">/100</div>
                  </div>
                  <div className="mt-2 h-1 rounded-full bg-white/[0.05] overflow-hidden">
                    <div className="h-full bg-gradient-primary" style={{ width: `${v}%` }} />
                  </div>
                </div>
              );
            })}
          </div>
        </Card>
      </section>

      {/* Deadicorn Score (radar) */}
      <section className="mx-auto max-w-[1400px] px-6 pb-12 grid gap-6 lg:grid-cols-[1fr_1fr]">
        <Card title="Deadicorn Score" sub="Composite risk radar">
          <Radar values={s.risk} score={score} />
        </Card>
        <Card title="Timeline" sub={`${s.founded} → ${s.shutdown}`}>
          <ol className="relative mt-2">
            <div className="absolute left-[7px] top-2 bottom-2 w-px bg-gradient-to-b from-violet-500/40 via-pink-500/40 to-red-500/40" />
            {s.timeline.map((t: Startup["timeline"][number], i: number) => (
              <li key={i} className="relative pl-6 py-3">
                <span
                  className="absolute left-0 top-4 size-3.5 rounded-full ring-4 ring-background"
                  style={{
                    background: stageColor(t.stage),
                    boxShadow: `0 0 14px ${stageColor(t.stage)}`,
                  }}
                />
                <div className="flex items-center gap-2 text-xs">
                  <span
                    className="rounded-full px-2 py-0.5 text-[10px] uppercase tracking-[0.15em]"
                    style={{
                      background: stageColor(t.stage) + "22",
                      color: stageColor(t.stage),
                      border: `1px solid ${stageColor(t.stage)}33`,
                    }}
                  >
                    {t.stage}
                  </span>
                  <span className="font-mono text-muted-foreground">{t.year}</span>
                </div>
                <div className="mt-1 font-medium">{t.title}</div>
                <p className="text-sm text-muted-foreground">{t.detail}</p>
              </li>
            ))}
          </ol>
        </Card>
      </section>

      {/* Quotes */}
      {(s.founderQuotes.length || s.investorView.length) > 0 && (
        <section className="mx-auto max-w-[1400px] px-6 pb-12 grid gap-6 md:grid-cols-2">
          {s.founderQuotes.length > 0 && (
            <Card title="Founder quotes">
              <div className="space-y-4 mt-3">
                {s.founderQuotes.map((q: Startup["founderQuotes"][number], i: number) => (
                  <blockquote key={i} className="relative pl-5 border-l-2 border-primary/40">
                    <p className="text-[15px] italic">"{q.quote}"</p>
                    <footer className="mt-2 text-xs text-muted-foreground">— {q.who}</footer>
                  </blockquote>
                ))}
              </div>
            </Card>
          )}
          {s.investorView.length > 0 && (
            <Card title="Investor perspectives">
              <div className="space-y-4 mt-3">
                {s.investorView.map((q: Startup["investorView"][number], i: number) => (
                  <blockquote key={i} className="relative pl-5 border-l-2 border-pink-500/40">
                    <p className="text-[15px] italic">"{q.quote}"</p>
                    <footer className="mt-2 text-xs text-muted-foreground">— {q.who}</footer>
                  </blockquote>
                ))}
              </div>
            </Card>
          )}
        </section>
      )}

      {/* Lessons */}
      <section className="mx-auto max-w-[1400px] px-6 pb-12">
        <Card title="Lessons learned" sub={`${s.lessons.length} insights extracted`}>
          <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {s.lessons.map((l: string, i: number) => (
              <div
                key={i}
                className="relative overflow-hidden rounded-xl border border-white/[0.06] bg-white/[0.02] p-4"
              >
                <div className="absolute -top-8 -right-8 size-24 rounded-full bg-gradient-primary opacity-15 blur-2xl" />
                <div className="text-[10px] uppercase tracking-[0.2em] text-muted-foreground">
                  #{String(i + 1).padStart(2, "0")}
                </div>
                <p className="mt-2 text-sm font-medium">"{l}"</p>
              </div>
            ))}
          </div>
        </Card>
      </section>

      {/* Related */}
      <section className="mx-auto max-w-[1400px] px-6 pb-24">
        <div className="text-[10px] uppercase tracking-[0.2em] text-muted-foreground">
          Related deadicorns
        </div>
        <h3 className="mt-2 text-2xl font-semibold tracking-tight">Died of similar causes</h3>
        <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {related.map((r) => (
            <Tombstone key={r.slug} s={r} />
          ))}
        </div>
      </section>
    </div>
  );
}

function Kpi({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-xl border border-white/[0.06] bg-white/[0.02] px-4 py-3">
      <div className="text-[10px] uppercase tracking-[0.15em] text-muted-foreground">{label}</div>
      <div className="mt-1 font-mono text-lg">{value}</div>
    </div>
  );
}

function Card({
  title,
  sub,
  children,
}: {
  title: string;
  sub?: string;
  children: React.ReactNode;
}) {
  return (
    <div className="relative overflow-hidden rounded-2xl border border-white/[0.06] bg-[#0E0E12]/80 p-6">
      <div className="flex items-center justify-between">
        <div className="text-[10px] uppercase tracking-[0.2em] text-muted-foreground">{title}</div>
        {sub && <div className="font-mono text-[10px] text-muted-foreground">{sub}</div>}
      </div>
      <div className="mt-3">{children}</div>
    </div>
  );
}

function stageColor(stage: string) {
  return (
    (
      {
        Idea: "#8B5CF6",
        Launch: "#A855F7",
        Funding: "#A855F7",
        Growth: "#EC4899",
        Peak: "#10B981",
        Decline: "#F59E0B",
        Shutdown: "#EF4444",
      } as Record<string, string>
    )[stage] ?? "#A855F7"
  );
}

function Radar({ values, score }: { values: Record<string, number>; score: number }) {
  const axes = Object.entries(values);
  const size = 320,
    cx = size / 2,
    cy = size / 2,
    R = 120;
  const pts = axes.map(([_, v], i) => {
    const a = (i / axes.length) * Math.PI * 2 - Math.PI / 2;
    const r = (v / 100) * R;
    return [cx + Math.cos(a) * r, cy + Math.sin(a) * r];
  });
  return (
    <div className="mt-2 grid gap-4 sm:grid-cols-[1fr_180px]">
      <div className="relative grid place-items-center">
        <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`}>
          <defs>
            <radialGradient id="rfill" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#EC4899" stopOpacity="0.45" />
              <stop offset="100%" stopColor="#8B5CF6" stopOpacity="0.08" />
            </radialGradient>
            <linearGradient id="rstroke" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0" stopColor="#8B5CF6" />
              <stop offset="1" stopColor="#EC4899" />
            </linearGradient>
          </defs>
          {[0.25, 0.5, 0.75, 1].map((t) => (
            <circle key={t} cx={cx} cy={cy} r={R * t} fill="none" stroke="rgba(255,255,255,0.06)" />
          ))}
          {axes.map((_, i) => {
            const a = (i / axes.length) * Math.PI * 2 - Math.PI / 2;
            return (
              <line
                key={i}
                x1={cx}
                y1={cy}
                x2={cx + Math.cos(a) * R}
                y2={cy + Math.sin(a) * R}
                stroke="rgba(255,255,255,0.06)"
              />
            );
          })}
          <polygon
            points={pts.map((p) => p.join(",")).join(" ")}
            fill="url(#rfill)"
            stroke="url(#rstroke)"
            strokeWidth="2"
          />
          {pts.map(([x, y], i) => (
            <circle
              key={i}
              cx={x}
              cy={y}
              r="4"
              fill="#0E0E12"
              stroke="url(#rstroke)"
              strokeWidth="2"
            />
          ))}
          {axes.map(([k], i) => {
            const a = (i / axes.length) * Math.PI * 2 - Math.PI / 2;
            const lx = cx + Math.cos(a) * (R + 18),
              ly = cy + Math.sin(a) * (R + 18);
            return (
              <text
                key={k}
                x={lx}
                y={ly}
                textAnchor="middle"
                dominantBaseline="middle"
                className="fill-muted-foreground"
                fontSize="10"
                style={{ letterSpacing: "0.15em", textTransform: "uppercase" }}
              >
                {k}
              </text>
            );
          })}
          <circle cx={cx} cy={cy} r="30" fill="#0E0E12" stroke="rgba(255,255,255,0.08)" />
          <text
            x={cx}
            y={cy + 2}
            textAnchor="middle"
            dominantBaseline="middle"
            className="fill-foreground"
            fontSize="22"
            fontWeight="600"
          >
            {score}
          </text>
        </svg>
      </div>
      <ul className="flex flex-col justify-center gap-2.5">
        {axes.map(([k, v]) => (
          <li key={k} className="flex items-center gap-2 text-xs">
            <span className="w-20 text-muted-foreground uppercase tracking-[0.12em] truncate">
              {k}
            </span>
            <div className="flex-1 h-1.5 rounded-full bg-white/[0.05] overflow-hidden">
              <div className="h-full bg-gradient-primary" style={{ width: `${v}%` }} />
            </div>
            <span className="font-mono w-7 text-right">{v}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}
