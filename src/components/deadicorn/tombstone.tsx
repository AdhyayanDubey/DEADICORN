import { Link } from "@tanstack/react-router";
import type { Startup } from "@/data/startups";

export function Tombstone({
  s,
  variant = "default",
}: {
  s: Startup;
  variant?: "default" | "tall" | "wide";
}) {
  return (
    <Link
      to="/startup/$slug"
      params={{ slug: s.slug }}
      className="group relative block tile tile-hover p-7 h-full"
    >
      {/* blood seam */}
      <span className="absolute left-0 top-0 bottom-0 w-px bg-signal origin-top scale-y-0 group-hover:scale-y-100 transition-transform duration-500" />
      {/* serif obituary index */}
      <div className="flex items-start justify-between gap-3">
        <Monogram name={s.name} />
        <div className="text-right">
          <div className="eyebrow">{s.industry}</div>
          <div className="mt-1 font-mono text-[11px] text-ash num">
            {s.founded}
            <span className="mx-1 text-bone/40">—</span>
            {s.shutdown}
          </div>
        </div>
      </div>

      <div className="mt-10">
        <h3 className="font-display font-medium text-[clamp(1.8rem,2.6vw,2.4rem)] leading-[0.95] tracking-[-0.02em] text-bone group-hover:text-bone transition-colors">
          {s.name}
          <span className="text-signal align-top text-[0.45em] ml-1.5 inline-block transition-transform duration-500 group-hover:rotate-180">
            ✕
          </span>
        </h3>
        <p className="mt-4 font-display italic text-[17px] leading-[1.35] text-bone/80">
          "{s.epitaph}"
        </p>
      </div>

      <div className="mt-8 grid grid-cols-3 hairline-t pt-5 gap-0">
        <Stat label="Raised" value={`$${fmt(s.funding)}`} />
        <Stat label="Peak HC" value={`${s.employeesPeak}`} bordered />
        <Stat label="Lifespan" value={`${s.shutdown - s.founded}y`} bordered />
      </div>

      <div className="mt-6 flex flex-wrap gap-x-3 gap-y-1">
        {s.failureReasons.slice(0, 3).map((r) => (
          <span key={r} className="text-[10px] font-mono uppercase tracking-[0.18em] text-ash">
            <span className="text-signal mr-1.5">/</span>
            {r}
          </span>
        ))}
      </div>
    </Link>
  );
}

function Stat({
  label,
  value,
  bordered = false,
}: {
  label: string;
  value: string;
  bordered?: boolean;
}) {
  return (
    <div className={bordered ? "pl-4 hairline-l" : ""}>
      <div className="eyebrow">{label}</div>
      <div className="font-display text-[22px] leading-none mt-1.5 text-bone num">{value}</div>
    </div>
  );
}
function fmt(n: number) {
  return n >= 1000 ? `${(n / 1000).toFixed(1)}B` : `${n}M`;
}

export function Monogram({ name, size = 44 }: { name: string; size?: number }) {
  const letters = name
    .replace(/[^A-Za-z ]/g, "")
    .split(" ")
    .map((w) => w[0])
    .filter(Boolean)
    .slice(0, 2)
    .join("")
    .toUpperCase();
  return (
    <div
      className="relative grid place-items-center hairline bg-background text-bone"
      style={{ width: size, height: size }}
    >
      <span className="absolute inset-0 cross-rule opacity-40" />
      <span className="relative font-display text-[18px] leading-none tracking-tight">
        {letters}
      </span>
      <span className="absolute -bottom-px left-1.5 right-1.5 h-px bg-signal" />
    </div>
  );
}
