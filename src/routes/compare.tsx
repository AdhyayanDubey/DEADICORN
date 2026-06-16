import { createFileRoute } from "@tanstack/react-router";
import { STARTUPS, type Startup } from "@/data/startups";
import { useState } from "react";

export const Route = createFileRoute("/compare")({
  head: () => ({
    meta: [
      { title: "Compare — Deadicorn" },
      { name: "description", content: "Put two failed startups side by side." },
      { property: "og:title", content: "Compare — Deadicorn" },
    ],
  }),
  component: Compare,
});

function Compare() {
  const [a, setA] = useState("moviepass");
  const [b, setB] = useState("quibi");
  const sa = STARTUPS.find((x) => x.slug === a)!;
  const sb = STARTUPS.find((x) => x.slug === b)!;
  return (
    <div className="mx-auto max-w-[1400px] px-6 pt-16 pb-24">
      <div className="text-[11px] font-mono uppercase tracking-[0.25em] text-muted-foreground">
        <span className="mr-2 inline-block size-1.5 rounded-full bg-gradient-primary align-middle" />
        Compare
      </div>
      <h1 className="mt-3 text-[clamp(2rem,5vw,4rem)] font-semibold tracking-tight leading-[1]">
        Two autopsies, <span className="text-gradient">side by side.</span>
      </h1>
      <div className="mt-10 grid gap-6 md:grid-cols-2">
        <Picker label="Left tombstone" value={a} onChange={setA} />
        <Picker label="Right tombstone" value={b} onChange={setB} />
      </div>
      <div className="mt-10 grid gap-6 md:grid-cols-2">
        <Side s={sa} />
        <Side s={sb} />
      </div>
      <div className="mt-10 rounded-2xl border border-white/[0.06] bg-[#0E0E12]/80 p-6">
        <div className="text-[10px] uppercase tracking-[0.2em] text-muted-foreground">
          Shared failure DNA
        </div>
        <div className="mt-4 grid gap-2 text-sm">
          {(Object.keys(sa.failureDNA) as (keyof Startup["failureDNA"])[]).map((k) => (
            <div key={k} className="grid grid-cols-[100px_1fr_40px_1fr_100px] items-center gap-2">
              <span className="font-mono text-xs uppercase tracking-[0.12em] text-muted-foreground">
                {k}
              </span>
              <Bar v={sa.failureDNA[k]} side="left" />
              <span className="text-xs text-muted-foreground text-center font-mono">
                {sa.failureDNA[k]} · {sb.failureDNA[k]}
              </span>
              <Bar v={sb.failureDNA[k]} side="right" />
              <span />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function Picker({
  label,
  value,
  onChange,
}: {
  label: string;
  value: string;
  onChange: (v: string) => void;
}) {
  return (
    <div>
      <label className="text-[10px] uppercase tracking-[0.2em] text-muted-foreground">
        {label}
      </label>
      <select
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="mt-2 w-full rounded-lg border border-white/[0.08] bg-white/[0.02] px-3 py-2.5 text-sm"
      >
        {STARTUPS.map((s) => (
          <option key={s.slug} value={s.slug}>
            {s.name}
          </option>
        ))}
      </select>
    </div>
  );
}

function Side({ s }: { s: Startup }) {
  return (
    <div className="rounded-2xl border border-white/[0.06] bg-[#0E0E12]/80 p-6">
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-semibold tracking-tight">{s.name}</h2>
        <span className="font-mono text-xs text-muted-foreground">
          {s.founded}—{s.shutdown}
        </span>
      </div>
      <p className="mt-1 text-sm italic text-muted-foreground">"{s.epitaph}"</p>
      <dl className="mt-5 grid grid-cols-2 gap-4 text-sm">
        <div>
          <dt className="text-[10px] uppercase tracking-[0.15em] text-muted-foreground">
            Industry
          </dt>
          <dd className="mt-0.5">{s.industry}</dd>
        </div>
        <div>
          <dt className="text-[10px] uppercase tracking-[0.15em] text-muted-foreground">Raised</dt>
          <dd className="mt-0.5 font-mono">${s.funding}M</dd>
        </div>
        <div>
          <dt className="text-[10px] uppercase tracking-[0.15em] text-muted-foreground">Peak HC</dt>
          <dd className="mt-0.5 font-mono">{s.employeesPeak}</dd>
        </div>
        <div>
          <dt className="text-[10px] uppercase tracking-[0.15em] text-muted-foreground">
            Lifespan
          </dt>
          <dd className="mt-0.5 font-mono">{s.shutdown - s.founded}y</dd>
        </div>
      </dl>
      <div className="mt-5">
        <div className="text-[10px] uppercase tracking-[0.15em] text-muted-foreground">
          Cause of death
        </div>
        <div className="mt-2 flex flex-wrap gap-1.5">
          {s.failureReasons.map((r) => (
            <span
              key={r}
              className="rounded-full bg-destructive/10 text-destructive px-2 py-0.5 text-[10px] uppercase tracking-[0.12em] border border-destructive/20"
            >
              {r}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}

function Bar({ v, side }: { v: number; side: "left" | "right" }) {
  return (
    <div
      className={
        "h-1.5 rounded-full bg-white/[0.05] overflow-hidden " +
        (side === "left" ? "[direction:rtl]" : "")
      }
    >
      <div className="h-full bg-gradient-primary" style={{ width: `${v}%` }} />
    </div>
  );
}
