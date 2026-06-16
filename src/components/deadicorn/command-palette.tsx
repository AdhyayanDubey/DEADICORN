import { useEffect, useMemo, useState } from "react";
import { useNavigate } from "@tanstack/react-router";
import { STARTUPS, ALL_REASONS, INDUSTRIES } from "@/data/startups";

type Item = {
  id: string;
  label: string;
  sub?: string;
  kind: "Startup" | "Industry" | "Reason" | "Page";
  to: string;
  params?: Record<string, string>;
};

const TRENDING = ["Theranos", "WeWork", "Quibi", "FTX-like fraud", "Bird Rides"];
const SUGGESTED = [
  "Show me failures caused by burn rate",
  "Largest losses in CleanTech",
  "Founders who raised too early",
  "Companies killed by competition",
];

export function CommandPalette({
  open,
  onOpenChange,
}: {
  open: boolean;
  onOpenChange: (v: boolean) => void;
}) {
  const [q, setQ] = useState("");
  const [active, setActive] = useState(0);
  const navigate = useNavigate();

  useEffect(() => {
    if (open) {
      setQ("");
      setActive(0);
    }
  }, [open]);

  const items: Item[] = useMemo(() => {
    const startupItems: Item[] = STARTUPS.map((s) => ({
      id: `s:${s.slug}`,
      label: s.name,
      sub: `${s.industry} · $${s.funding}M · ${s.founded}–${s.shutdown}`,
      kind: "Startup",
      to: "/startup/$slug",
      params: { slug: s.slug },
    }));
    const industryItems: Item[] = INDUSTRIES.map((i) => ({
      id: `i:${i}`,
      label: i,
      sub: `Filter ecosystem by ${i}`,
      kind: "Industry",
      to: "/explore",
    }));
    const reasonItems: Item[] = ALL_REASONS.map((r) => ({
      id: `r:${r}`,
      label: r,
      sub: "Failure pattern",
      kind: "Reason",
      to: "/lab",
    }));
    const pages: Item[] = [
      {
        id: "p:explore",
        label: "Ecosystem",
        sub: "Open the constellation",
        kind: "Page",
        to: "/explore",
      },
      {
        id: "p:lab",
        label: "Failure Lab",
        sub: "Intelligence & analytics",
        kind: "Page",
        to: "/lab",
      },
      {
        id: "p:lessons",
        label: "Lessons Vault",
        sub: "Collectible insights",
        kind: "Page",
        to: "/lessons",
      },
      {
        id: "p:compare",
        label: "Compare",
        sub: "Side by side autopsies",
        kind: "Page",
        to: "/compare",
      },
    ];
    const all = [...pages, ...startupItems, ...industryItems, ...reasonItems];
    if (!q.trim()) return all.slice(0, 12);
    const needle = q.toLowerCase();
    return all
      .filter(
        (i) => i.label.toLowerCase().includes(needle) || i.sub?.toLowerCase().includes(needle),
      )
      .slice(0, 30);
  }, [q]);

  useEffect(() => {
    if (!open) return;
    function onKey(e: KeyboardEvent) {
      if (e.key === "Escape") onOpenChange(false);
      if (e.key === "ArrowDown") {
        e.preventDefault();
        setActive((a) => Math.min(items.length - 1, a + 1));
      }
      if (e.key === "ArrowUp") {
        e.preventDefault();
        setActive((a) => Math.max(0, a - 1));
      }
      if (e.key === "Enter") {
        e.preventDefault();
        const it = items[active];
        if (it) {
          onOpenChange(false);
          navigate({ to: it.to as never, params: it.params as never });
        }
      }
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, items, active, navigate, onOpenChange]);

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-[100] flex items-start justify-center pt-[12vh] px-4"
      onClick={() => onOpenChange(false)}
    >
      <div className="absolute inset-0 bg-background/80 backdrop-blur-xl animate-[fade-in_180ms_ease-out]" />
      <div
        onClick={(e) => e.stopPropagation()}
        className="relative w-full max-w-2xl overflow-hidden hairline bg-[#0d0d10]/98 shadow-[0_30px_80px_-30px_rgba(0,0,0,0.9)]"
      >
        <div className="absolute inset-x-0 top-0 h-px bg-signal" />
        <div className="flex items-center gap-3 px-5 py-4 hairline-b">
          <svg
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            className="size-4 text-muted-foreground"
          >
            <circle cx="11" cy="11" r="7" />
            <path d="m20 20-3.5-3.5" strokeLinecap="round" />
          </svg>
          <input
            autoFocus
            value={q}
            onChange={(e) => {
              setQ(e.target.value);
              setActive(0);
            }}
            placeholder="Search startups, industries, founders, mistakes…"
            className="flex-1 bg-transparent outline-none font-display text-[20px] text-bone placeholder:text-ash/80 placeholder:italic"
          />
          <kbd className="hairline bg-background px-1.5 py-0.5 text-[10px] font-mono text-ash">
            esc
          </kbd>
        </div>

        {!q && (
          <div className="px-5 pt-4">
            <div className="eyebrow mb-2">Trending failures</div>
            <div className="flex flex-wrap gap-1.5 mb-4">
              {TRENDING.map((t) => (
                <button
                  key={t}
                  onClick={() => setQ(t)}
                  className="hairline px-2.5 py-1 text-[11px] uppercase tracking-[0.14em] text-bone hover:text-signal"
                >
                  {t}
                </button>
              ))}
            </div>
            <div className="eyebrow mb-2">Suggested searches</div>
            <div className="grid gap-1 mb-2">
              {SUGGESTED.map((s) => (
                <button
                  key={s}
                  onClick={() => setQ(s)}
                  className="text-left px-2.5 py-1.5 font-display italic text-[16px] text-bone/85 hover:text-signal"
                >
                  "{s}"
                </button>
              ))}
            </div>
          </div>
        )}

        <div className="max-h-[55vh] overflow-y-auto py-2">
          {items.length === 0 && (
            <div className="px-5 py-10 text-center font-display italic text-[20px] text-ash">
              Nothing here is buried under that name.
            </div>
          )}
          {items.map((it, i) => (
            <button
              key={it.id}
              onMouseEnter={() => setActive(i)}
              onClick={() => {
                onOpenChange(false);
                navigate({ to: it.to as never, params: it.params as never });
              }}
              className={
                "w-full flex items-center gap-3 px-5 py-2.5 text-left transition-colors " +
                (i === active
                  ? "bg-[#16161a] border-l border-signal"
                  : "hover:bg-[#101013] border-l border-transparent")
              }
            >
              <KindGlyph kind={it.kind} />
              <div className="min-w-0 flex-1">
                <div className="font-display text-[17px] leading-tight text-bone truncate">
                  {it.label}
                </div>
                {it.sub && (
                  <div className="text-[11px] font-mono text-ash truncate mt-0.5">{it.sub}</div>
                )}
              </div>
              <span className="eyebrow">{it.kind}</span>
            </button>
          ))}
        </div>
        <div className="flex items-center justify-between hairline-t px-5 py-2.5 text-[11px] font-mono uppercase tracking-[0.14em] text-ash">
          <div className="flex items-center gap-3">
            <KbdHint k="↑↓" /> navigate
            <KbdHint k="↵" /> open
          </div>
          <div className="italic font-display normal-case tracking-normal text-[13px]">
            Search powered by the dead.
          </div>
        </div>
      </div>
    </div>
  );
}

function KbdHint({ k }: { k: string }) {
  return <kbd className="hairline bg-background px-1.5 py-0.5 font-mono text-ash">{k}</kbd>;
}

function KindGlyph({ kind }: { kind: Item["kind"] }) {
  const map: Record<Item["kind"], string> = {
    Startup: "✸",
    Industry: "◇",
    Reason: "✕",
    Page: "→",
  };
  return (
    <span
      className={
        "grid size-7 place-items-center hairline text-[12px] " +
        (kind === "Reason" ? "text-signal" : "text-bone")
      }
    >
      {map[kind]}
    </span>
  );
}
