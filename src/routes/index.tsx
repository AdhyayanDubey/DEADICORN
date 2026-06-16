import { createFileRoute, Link } from "@tanstack/react-router";
import { STARTUPS, type Startup } from "@/data/startups";
import { Tombstone } from "@/components/deadicorn/tombstone";
import { useState, useEffect, useMemo } from "react";
import {
  TrendingDown,
  Clock,
  Database,
  ArrowUpRight,
  Flame,
  Plus,
  Compass,
  BookOpen,
  Filter,
  Sliders,
  AlertTriangle,
  Search,
  ArrowUpDown,
  ChevronRight,
  TrendingUp,
  Activity,
} from "lucide-react";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Deadicorn — The Editorial Archive of Startup Collapse" },
      {
        name: "description",
        content:
          "A high-fidelity editorial registry of failed venture capital projects. Study the patterns of collapse, review the autopsy reports, and decode the Failure DNA.",
      },
      { property: "og:title", content: "Deadicorn — The Editorial Archive of Startup Collapse" },
      {
        property: "og:description",
        content: "A high-fidelity editorial registry of failed venture capital projects.",
      },
    ],
  }),
  component: Index,
});

function fmtMoney(n: number) {
  return n >= 1000 ? `$${(n / 1000).toFixed(1)}B` : `$${n}M`;
}

// Interactive Live Ticker hook to count up burned capital
function useLiveBurnRate(initialValue: number) {
  const [value, setValue] = useState(initialValue);

  useEffect(() => {
    const interval = setInterval(() => {
      setValue((prev) => prev + Math.floor(Math.random() * 720) + 120);
    }, 60);

    return () => clearInterval(interval);
  }, []);

  return value;
}

const DNA_VECTORS = [
  {
    key: "pmf" as const,
    label: "Product-Market Fit",
    stat: "42% of cases",
    desc: "Building a highly sophisticated solution for a non-existent market or fundamentally misjudging customer willingness to pay.",
    color: "text-signal",
  },
  {
    key: "burn" as const,
    label: "Cash Burn Acceleration",
    stat: "38% of cases",
    desc: "Premature scaling of marketing, sales, and executive payroll before establishing positive unit economics or client retention.",
    color: "text-signal",
  },
  {
    key: "timing" as const,
    label: "Market Timing Mismatch",
    stat: "29% of cases",
    desc: "Launching either years ahead of consumer adoption and digital infrastructure, or directly into sudden macroeconomic liquidity traps.",
    color: "text-signal",
  },
  {
    key: "competition" as const,
    label: "Platform & Competitor Squash",
    stat: "22% of cases",
    desc: "Inability to compete with well-capitalized incumbents or platform gatekeepers who abruptly change their access rules.",
    color: "text-signal",
  },
  {
    key: "leadership" as const,
    label: "Governance & Hubris",
    stat: "18% of cases",
    desc: "Founder-centric governance failures, toxic board negligence, or fraudulent metric amplification to sustain venture hype.",
    color: "text-signal",
  },
  {
    key: "monetization" as const,
    label: "Inverted Unit Economics",
    stat: "31% of cases",
    desc: "Selling products at a significant gross loss to capture market share, with the false assumption that scale alone fixes margins.",
    color: "text-signal",
  },
];

function Index() {
  const totalRaisedM = useMemo(() => STARTUPS.reduce((a, s) => a + s.funding, 0), []);
  const initialCapital = totalRaisedM * 1_000_000;
  const liveCapital = useLiveBurnRate(initialCapital);

  // Featured list for showcase
  const featuredStartups = useMemo(() => {
    return STARTUPS.filter(
      (s) => ["quibi", "moviepass", "theranos", "wework"].includes(s.slug) || s.funding > 500,
    ).slice(0, 4);
  }, []);

  const [activeFeatured, setActiveFeatured] = useState<Startup>(featuredStartups[0] || STARTUPS[0]);
  const [selectedIndustry, setSelectedIndustry] = useState<string>("All");

  // DNA Spectrum Analyzer State
  const [activeVector, setActiveVector] = useState(DNA_VECTORS[0]);
  const vectorStartups = useMemo(() => {
    return STARTUPS.filter((s) => (s.failureDNA[activeVector.key] || 0) > 60).slice(0, 3);
  }, [activeVector]);

  // Simulator State
  const [simFunding, setSimFunding] = useState(50); // $50M
  const [simBurn, setSimBurn] = useState(2.5); // $2.5M/mo
  const [simGrowth, setSimGrowth] = useState(1.2); // 1.2x burn acceleration/yr

  const simResult = useMemo(() => {
    const months = Math.min(60, Math.round(simFunding / (simBurn * simGrowth)));
    let classification = "Typical Runway";
    let warning = "";
    let colorClass = "text-bone";

    if (months <= 6) {
      classification = "CRITICAL CAPITULATION (Vaporization Hazard)";
      warning =
        "Capital is burning faster than operational validation. Immediate shutdown or fire-sale liquidation is highly probable.";
      colorClass = "text-signal";
    } else if (months <= 12) {
      classification = "VULTURE RANGE (Severe Restructuring)";
      warning =
        "Under 1 year of runway. Series B/C bridge rounds unlikely at current metrics. Extreme cost rationalization required.";
      colorClass = "text-warning";
    } else if (months <= 24) {
      classification = "VENTURE NORMAL (Typical Runway)";
      warning =
        "Standard operational runway buffer. Focus must shift entirely to unit economics before scaling further.";
      colorClass = "text-success";
    } else {
      classification = "BOOTSTRAP SUSTAINABLE (Capital Outlier)";
      warning =
        "Exceptional capital efficiency. Extremely rare for early-stage venture backing. Positioned for long-term endurance.";
      colorClass = "text-bone";
    }

    return { months, classification, warning, colorClass };
  }, [simFunding, simBurn, simGrowth]);

  // Ledger Table State
  const [ledgerSearch, setLedgerSearch] = useState("");
  const [ledgerSort, setLedgerSort] = useState<"funding" | "lifespan" | "founded">("funding");
  const [ledgerOrder, setLedgerOrder] = useState<"asc" | "desc">("desc");

  const sortedLedger = useMemo(() => {
    const list = STARTUPS.filter(
      (s) =>
        s.name.toLowerCase().includes(ledgerSearch.toLowerCase()) ||
        s.industry.toLowerCase().includes(ledgerSearch.toLowerCase()),
    );

    list.sort((a, b) => {
      let valA = 0;
      let valB = 0;
      if (ledgerSort === "funding") {
        valA = a.funding;
        valB = b.funding;
      } else if (ledgerSort === "lifespan") {
        valA = a.shutdown - a.founded;
        valB = b.shutdown - b.founded;
      } else if (ledgerSort === "founded") {
        valA = a.founded;
        valB = b.founded;
      }

      return ledgerOrder === "desc" ? valB - valA : valA - valB;
    });

    return list.slice(0, 8); // Show top 8 items for premium layout density
  }, [ledgerSearch, ledgerSort, ledgerOrder]);

  const toggleSort = (field: "funding" | "lifespan" | "founded") => {
    if (ledgerSort === field) {
      setLedgerOrder((prev) => (prev === "desc" ? "asc" : "desc"));
    } else {
      setLedgerSort(field);
      setLedgerOrder("desc");
    }
  };

  // Get distinct list of industries for filters on homepage
  const homepageIndustries = useMemo(() => {
    return ["All", ...Array.from(new Set(STARTUPS.map((s) => s.industry))).slice(0, 5)];
  }, []);

  // Filtered list of tombstones for feed
  const filteredTombstones = useMemo(() => {
    return STARTUPS.filter(
      (s) => selectedIndustry === "All" || s.industry === selectedIndustry,
    ).slice(0, 6);
  }, [selectedIndustry]);

  const totalRaisedB = (totalRaisedM / 1000).toFixed(1);
  const medianLife = Math.round(
    STARTUPS.reduce((a, s) => a + (s.shutdown - s.founded), 0) / STARTUPS.length,
  );

  return (
    <div className="relative overflow-hidden bg-background">
      {/* Visual background lines and accents */}
      <div className="absolute inset-0 pointer-events-none z-0">
        <div className="absolute top-[20vh] left-[10%] w-[500px] h-[500px] rounded-full bg-signal/5 blur-[120px]" />
        <div className="absolute top-[60vh] right-[10%] w-[600px] h-[600px] rounded-full bg-ash/5 blur-[150px]" />
      </div>

      {/* AUTOPSY WIRE NEWS TICKER */}
      <div className="relative z-25 border-b border-white/[0.06] bg-[#0A0A0C]/90 py-2.5 overflow-hidden select-none">
        <div className="marquee-track flex gap-12 font-mono text-[9px] uppercase tracking-[0.24em] text-ash/80">
          {Array.from({ length: 4 }).map((_, idx) => (
            <div key={idx} className="flex gap-12 items-center flex-shrink-0">
              <span className="text-signal font-semibold">AUTOPSY WIRE</span>
              {STARTUPS.slice(0, 8).map((s) => (
                <span key={`${s.slug}-${idx}`} className="flex items-center gap-3">
                  <span className="size-1 rounded-full bg-signal" />
                  <span className="text-bone font-medium">{s.name}</span>
                  <span className="text-ash">{fmtMoney(s.funding)} burned</span>
                  <span className="text-ash/40">({s.shutdown})</span>
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>

      {/* 1 — HERO SECTION */}
      <section className="relative z-10 mx-auto max-w-[1320px] px-8 min-h-[85vh] flex flex-col justify-center pt-20 pb-16">
        <div className="max-w-5xl">
          <div className="flex items-center gap-3 animate-[blur-in_0.5s_ease-out_both]">
            <span className="inline-block size-2 rounded-full bg-signal animate-pulse" />
            <span className="font-mono text-[10px] uppercase tracking-[0.26em] text-ash">
              The Editorial Registry of Venture Collapse
            </span>
          </div>

          <h1 className="mt-8 font-display font-normal text-[clamp(2.5rem,6.5vw,6.5rem)] leading-[0.96] tracking-[-0.02em] text-bone animate-[blur-in_0.6s_ease-out_0.15s_both]">
            Audit the capital that <br />
            <span className="italic text-ash/80">did not</span> return.
          </h1>

          <p className="mt-8 max-w-[62ch] text-[16px] md:text-[18px] leading-[1.65] text-ash/80 animate-[blur-in_0.6s_ease-out_0.3s_both]">
            Deadicorn compiles autopsy records of the world’s most expensive corporate collapses. No
            posturing. No retrospective pivots. Just cold numbers and structural analysis.
          </p>

          {/* Dynamic Burn Rate Counter */}
          <div className="mt-12 inline-block border border-white/[0.07] bg-white/[0.02] backdrop-blur-md px-6 py-5 rounded-lg max-w-lg animate-[blur-in_0.6s_ease-out_0.45s_both]">
            <div className="flex items-center gap-2 font-mono text-[9px] uppercase tracking-[0.2em] text-ash">
              <Flame className="size-3 text-signal animate-pulse" />
              <span>Incinerated Capital Counter (Real-time Est.)</span>
            </div>
            <div className="mt-2 font-mono text-[24px] md:text-[32px] font-semibold text-bone tabular-nums leading-none tracking-tight select-all">
              ${liveCapital.toLocaleString()}
            </div>
          </div>

          {/* CTAs */}
          <div className="mt-12 flex flex-wrap items-center gap-8 animate-[blur-in_0.6s_ease-out_0.55s_both]">
            <Link
              to="/explore"
              className="group inline-flex items-center gap-3 bg-bone px-8 py-4 text-[11px] font-semibold uppercase tracking-[0.24em] text-background transition-all duration-300 hover:bg-signal hover:text-bone hover:-translate-y-0.5"
            >
              <Compass className="size-3.5 transition-transform group-hover:rotate-45 duration-300" />
              <span>Inspect the Graveyard</span>
            </Link>
            <Link
              to="/lessons"
              className="group inline-flex items-center gap-2.5 text-[11px] font-semibold uppercase tracking-[0.22em] text-ash hover:text-bone transition-colors py-2"
            >
              <BookOpen className="size-3.5 text-signal" />
              <span className="underline-draw">Review the Lessons</span>
            </Link>
          </div>
        </div>
      </section>

      {/* 2 — INTERACTIVE FEATURED SHOWCASE */}
      <section className="section-y border-t border-white/[0.07] bg-surface-1/40">
        <div className="mx-auto max-w-[1320px] px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-6 border-b border-white/[0.07]">
            <div>
              <div className="eyebrow">Case Spotlight</div>
              <h2 className="mt-2 font-display text-[clamp(2rem,4vw,3.2rem)] leading-none text-bone font-normal">
                Dissecting Billion-Dollar Collapses
              </h2>
            </div>
            {/* Carousel Selector Tabs */}
            <div className="flex flex-wrap gap-2">
              {featuredStartups.map((s) => {
                const active = s.slug === activeFeatured.slug;
                return (
                  <button
                    key={s.slug}
                    onClick={() => setActiveFeatured(s)}
                    className={`px-4 py-2 font-mono text-[11px] uppercase tracking-[0.18em] transition-all rounded ${
                      active
                        ? "bg-bone text-background font-semibold"
                        : "bg-white/[0.02] border border-white/[0.06] text-ash hover:text-bone hover:bg-white/[0.04]"
                    }`}
                  >
                    {s.name}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="mt-12 transition-all duration-500">
            <div className="grid gap-12 lg:grid-cols-[1.5fr_1fr]">
              {/* Details Side */}
              <div className="animate-[blur-in_0.5s_ease-out_both]">
                <div className="flex items-center gap-4">
                  <span className="px-2.5 py-1 text-[9px] font-mono uppercase tracking-[0.2em] bg-signal/15 text-signal border border-signal/25 rounded">
                    {activeFeatured.industry}
                  </span>
                  <span className="font-mono text-[11px] text-ash">HQ: {activeFeatured.hq}</span>
                </div>

                <h3 className="mt-6 font-display font-normal text-[clamp(3rem,6vw,5.5rem)] leading-[0.94] tracking-[-0.02em] text-bone">
                  {activeFeatured.name}
                </h3>

                <p className="mt-8 font-mono text-xs uppercase tracking-[0.24em] text-ash">
                  {activeFeatured.founded} — {activeFeatured.shutdown} ·{" "}
                  {activeFeatured.shutdown - activeFeatured.founded} year lifespan
                </p>

                <blockquote className="mt-10 border-l border-signal pl-6 italic text-[20px] md:text-[24px] leading-relaxed text-bone/90 font-display">
                  &ldquo;{activeFeatured.epitaph}&rdquo;
                </blockquote>

                <p className="mt-8 text-sm text-ash/80 leading-relaxed max-w-2xl">
                  {activeFeatured.story}
                </p>

                <div className="mt-12 flex items-center gap-6">
                  <Link
                    to="/startup/$slug"
                    params={{ slug: activeFeatured.slug }}
                    className="group inline-flex items-center gap-2.5 text-[11px] font-semibold uppercase tracking-[0.24em] text-bone"
                  >
                    <span className="underline-draw">Read complete autopsy</span>
                    <ArrowUpRight className="size-4 text-signal transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </Link>
                </div>
              </div>

              {/* Visual / Metrics Side */}
              <div className="border border-white/[0.07] bg-[#0E0E12]/80 p-8 rounded-lg flex flex-col justify-between min-h-[400px] animate-[blur-in_0.5s_ease-out_0.15s_both]">
                <div>
                  <div className="font-mono text-[10px] uppercase tracking-[0.2em] text-ash">
                    Key Metrics of Collapse
                  </div>
                  <div className="mt-6 grid grid-cols-2 gap-6">
                    <div className="border-b border-white/[0.07] pb-4">
                      <span className="font-mono text-[9px] uppercase tracking-[0.15em] text-ash/70">
                        Capital Burned
                      </span>
                      <div className="mt-1 font-display text-2xl text-bone font-semibold select-all">
                        {fmtMoney(activeFeatured.funding)}
                      </div>
                    </div>
                    <div className="border-b border-white/[0.07] pb-4">
                      <span className="font-mono text-[9px] uppercase tracking-[0.15em] text-ash/70">
                        Peak Staff
                      </span>
                      <div className="mt-1 font-display text-2xl text-bone font-semibold select-all">
                        {activeFeatured.employeesPeak}
                      </div>
                    </div>
                  </div>
                </div>

                <div className="mt-10">
                  <div className="font-mono text-[10px] uppercase tracking-[0.2em] text-ash">
                    DNA Fingerprint (Top Failure Vectors)
                  </div>
                  <ul className="mt-6 space-y-4">
                    {Object.entries(activeFeatured.failureDNA)
                      .filter(([_, value]) => value > 60)
                      .slice(0, 3)
                      .map(([key, value]) => (
                        <li key={key} className="text-xs">
                          <div className="flex justify-between font-mono text-[10px] uppercase tracking-[0.15em] text-ash/80 mb-1">
                            <span className="capitalize">{key}</span>
                            <span className="text-signal">{value}%</span>
                          </div>
                          <div className="h-1 w-full bg-white/[0.05] rounded-full overflow-hidden">
                            <div
                              className="h-full bg-signal transition-all duration-700"
                              style={{ width: `${value}%` }}
                            />
                          </div>
                        </li>
                      ))}
                  </ul>
                </div>

                <div className="mt-10 pt-6 border-t border-white/[0.07]">
                  <div className="font-mono text-[9px] uppercase tracking-[0.2em] text-ash mb-3">
                    Core Lesson Learned
                  </div>
                  <p className="text-sm italic font-display text-ash/90 leading-snug">
                    &ldquo;{activeFeatured.lessons[0] || "Audit unit economics constantly."}&rdquo;
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* NEW — FAILURE DNA SPECTRUM ANALYZER */}
      <section className="section-y border-t border-white/[0.07] bg-black">
        <div className="mx-auto max-w-[1320px] px-8">
          <div className="eyebrow">Failure Vectors</div>
          <h2 className="mt-2 font-display text-[clamp(2rem,4vw,3.2rem)] leading-none text-bone font-normal">
            Failure DNA Spectrum Analyzer
          </h2>
          <p className="mt-4 max-w-2xl text-sm text-ash/70">
            Categorizing the failure metrics across the startup graveyard. Select a core failure
            axis to explore its description and matching case autopsies.
          </p>

          <div className="mt-12 grid gap-10 lg:grid-cols-[1fr_2.2fr]">
            {/* Vector Selector Tabs */}
            <div className="flex flex-col gap-2">
              {DNA_VECTORS.map((v) => {
                const isActive = activeVector.key === v.key;
                return (
                  <button
                    key={v.key}
                    onClick={() => setActiveVector(v)}
                    className={`group text-left px-5 py-4 border transition-all rounded-lg flex justify-between items-center ${
                      isActive
                        ? "bg-[#0E0E12] border-white/[0.12] text-bone"
                        : "bg-white/[0.01] border-white/[0.05] text-ash hover:text-bone hover:border-white/[0.09]"
                    }`}
                  >
                    <div>
                      <div className="font-display text-[15px] font-medium">{v.label}</div>
                      <div className="mt-1 font-mono text-[9px] tracking-wider uppercase opacity-60">
                        {v.stat}
                      </div>
                    </div>
                    <ChevronRight
                      className={`size-4 text-signal transition-transform ${isActive ? "translate-x-0.5" : "opacity-0 group-hover:opacity-100 group-hover:translate-x-0.5"}`}
                    />
                  </button>
                );
              })}
            </div>

            {/* Analysis & Autopsies Panel */}
            <div className="border border-white/[0.07] bg-[#0E0E12]/40 p-8 rounded-lg flex flex-col justify-between min-h-[500px]">
              <div>
                <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-2 pb-6 border-b border-white/[0.07]">
                  <h3 className="font-display text-2xl text-bone font-medium">
                    {activeVector.label} Analysis
                  </h3>
                  <span className="font-mono text-xs text-signal uppercase tracking-widest font-semibold">
                    {activeVector.stat}
                  </span>
                </div>

                <p className="mt-6 text-[15px] leading-relaxed text-ash/90 font-serif italic max-w-3xl">
                  &ldquo;{activeVector.desc}&ldquo;
                </p>
              </div>

              {/* Matching autopsies */}
              <div className="mt-10">
                <div className="font-mono text-[10px] uppercase tracking-[0.2em] text-ash/60 mb-5 flex items-center gap-2">
                  <Activity className="size-3 text-signal" />
                  <span>
                    Matching Autopsy Profiles ({vectorStartups.length} of{" "}
                    {STARTUPS.filter((s) => (s.failureDNA[activeVector.key] || 0) > 60).length}{" "}
                    shown)
                  </span>
                </div>

                <div className="grid gap-6 sm:grid-cols-3">
                  {vectorStartups.map((s) => (
                    <Link
                      key={s.slug}
                      to="/startup/$slug"
                      params={{ slug: s.slug }}
                      className="group relative block p-5 border border-white/[0.06] bg-white/[0.01] hover:bg-white/[0.03] transition-all rounded-lg"
                    >
                      <div className="font-mono text-[9px] text-ash/60 uppercase tracking-widest">
                        {s.shutdown} Death
                      </div>
                      <h4 className="mt-2 font-display text-[16px] text-bone font-semibold group-hover:text-signal transition-colors">
                        {s.name}
                      </h4>
                      <p className="mt-2 text-[11px] text-ash/80 line-clamp-2 leading-relaxed">
                        {s.tagline}
                      </p>
                      <div className="mt-4 pt-3 border-t border-white/[0.06] flex items-center justify-between text-[9px] font-mono uppercase tracking-wider text-ash/60">
                        <span>{fmtMoney(s.funding)} burned</span>
                        <span className="text-bone group-hover:text-signal transition-colors">
                          →
                        </span>
                      </div>
                    </Link>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3 — BY THE NUMBERS BENTO GRID */}
      <section className="section-y border-t border-white/[0.07]">
        <div className="mx-auto max-w-[1320px] px-8">
          <div className="eyebrow">Aggregate Data</div>
          <h2 className="mt-2 font-display text-[clamp(2rem,4vw,3.2rem)] leading-none text-bone font-normal">
            The Structural Statistics of Failure
          </h2>

          <div className="mt-12 grid gap-6 md:grid-cols-3">
            {/* Bento Card 1: Total Incinerated */}
            <div className="border border-white/[0.07] bg-white/[0.01] p-8 rounded-lg flex flex-col justify-between min-h-[300px]">
              <div>
                <div className="flex items-center justify-between">
                  <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-ash">
                    Total Capital Incinerated
                  </span>
                  <TrendingDown className="size-4 text-signal" />
                </div>
                <div className="mt-8 font-display text-[45px] leading-none text-bone font-semibold select-all">
                  ${totalRaisedB}B
                </div>
                <p className="mt-4 text-xs text-ash/80 leading-relaxed">
                  Cumulative seed, venture, and private investment destroyed across indexed startup
                  collapses.
                </p>
              </div>
              <div className="mt-6 pt-4 border-t border-white/[0.06] flex items-center justify-between text-[10px] font-mono uppercase tracking-[0.15em] text-ash/60">
                <span>Indexed Deadicorns</span>
                <span>{STARTUPS.length} Entries</span>
              </div>
            </div>

            {/* Bento Card 2: Median Lifespan */}
            <div className="border border-white/[0.07] bg-white/[0.01] p-8 rounded-lg flex flex-col justify-between min-h-[300px]">
              <div>
                <div className="flex items-center justify-between">
                  <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-ash">
                    Median Startup Lifespan
                  </span>
                  <Clock className="size-4 text-ash" />
                </div>
                <div className="mt-8 font-display text-[45px] leading-none text-bone font-semibold select-all">
                  {medianLife} Years
                </div>
                <p className="mt-4 text-xs text-ash/80 leading-relaxed">
                  The typical duration from commercial founding to absolute liquidation or
                  bankruptcy filing.
                </p>
              </div>

              {/* Mini life cycle graphic */}
              <div className="mt-6">
                <div className="flex justify-between font-mono text-[8px] uppercase tracking-[0.1em] text-ash/50 mb-1.5">
                  <span>Idea</span>
                  <span>Launch</span>
                  <span>Growth</span>
                  <span>Exit / Death</span>
                </div>
                <div className="h-1.5 w-full bg-white/[0.04] rounded-full overflow-hidden flex">
                  <div className="h-full bg-white/20" style={{ width: "25%" }} />
                  <div className="h-full bg-white/40" style={{ width: "25%" }} />
                  <div className="h-full bg-signal" style={{ width: "20%" }} />
                  <div className="h-full bg-black/40" style={{ width: "30%" }} />
                </div>
              </div>
            </div>

            {/* Bento Card 3: Database Index */}
            <div className="border border-white/[0.07] bg-white/[0.01] p-8 rounded-lg flex flex-col justify-between min-h-[300px]">
              <div>
                <div className="flex items-center justify-between">
                  <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-ash">
                    Graveyard Database
                  </span>
                  <Database className="size-4 text-ash" />
                </div>
                <div className="mt-8 font-display text-[45px] leading-none text-bone font-semibold select-all">
                  {STARTUPS.length} Documented
                </div>
                <p className="mt-4 text-xs text-ash/80 leading-relaxed">
                  Every autopsy is backed by founder quotes, investor analysis, timeline history,
                  and Failure DNA.
                </p>
              </div>

              <div className="mt-6 pt-4 border-t border-white/[0.06]">
                <Link
                  to="/compare"
                  className="inline-flex items-center gap-2 text-[10px] font-mono uppercase tracking-[0.15em] text-bone"
                >
                  <span className="underline-draw">Launch comparison lab</span>
                  <span>→</span>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* NEW — VENTURE RUNWAY SIMULATOR */}
      <section className="section-y border-t border-white/[0.07] bg-surface-1/40">
        <div className="mx-auto max-w-[1320px] px-8">
          <div className="grid gap-12 lg:grid-cols-[1fr_1.1fr]">
            {/* Inputs Side */}
            <div>
              <div className="eyebrow">Runway Calculator</div>
              <h2 className="mt-2 font-display text-[clamp(2rem,4vw,3rem)] leading-none text-bone font-normal">
                Venture Burn Simulator
              </h2>
              <p className="mt-4 text-sm text-ash/70 max-w-lg leading-relaxed">
                Venture economics are governed by clean mathematics. Adjust the capital sliders to
                calculate estimated operational runway and review its survival diagnostic.
              </p>

              <div className="mt-10 space-y-8 max-w-lg">
                {/* Funding Slider */}
                <div>
                  <div className="flex justify-between font-mono text-[10px] uppercase tracking-[0.15em] text-ash/85 mb-2.5">
                    <span>Funding Raised ($USD)</span>
                    <span className="text-bone font-medium">${simFunding}M</span>
                  </div>
                  <input
                    type="range"
                    min="5"
                    max="500"
                    step="5"
                    value={simFunding}
                    onChange={(e) => setSimFunding(Number(e.target.value))}
                    className="w-full h-1 bg-white/[0.08] rounded-lg appearance-none cursor-pointer accent-signal"
                  />
                  <div className="flex justify-between text-[9px] font-mono text-ash/40 mt-1.5">
                    <span>$5M</span>
                    <span>$250M</span>
                    <span>$500M</span>
                  </div>
                </div>

                {/* Burn Rate Slider */}
                <div>
                  <div className="flex justify-between font-mono text-[10px] uppercase tracking-[0.15em] text-ash/85 mb-2.5">
                    <span>Monthly Cash Burn</span>
                    <span className="text-bone font-medium">${simBurn}M / mo</span>
                  </div>
                  <input
                    type="range"
                    min="0.2"
                    max="10"
                    step="0.1"
                    value={simBurn}
                    onChange={(e) => setSimBurn(Number(e.target.value))}
                    className="w-full h-1 bg-white/[0.08] rounded-lg appearance-none cursor-pointer accent-signal"
                  />
                  <div className="flex justify-between text-[9px] font-mono text-ash/40 mt-1.5">
                    <span>$200K/mo</span>
                    <span>$5.0M/mo</span>
                    <span>$10.0M/mo</span>
                  </div>
                </div>

                {/* Burn Acceleration */}
                <div>
                  <div className="flex justify-between font-mono text-[10px] uppercase tracking-[0.15em] text-ash/85 mb-2.5">
                    <span>Burn Acceleration Factor</span>
                    <span className="text-bone font-medium">{simGrowth}x / yr</span>
                  </div>
                  <input
                    type="range"
                    min="1.0"
                    max="2.5"
                    step="0.1"
                    value={simGrowth}
                    onChange={(e) => setSimGrowth(Number(e.target.value))}
                    className="w-full h-1 bg-white/[0.08] rounded-lg appearance-none cursor-pointer accent-signal"
                  />
                  <div className="flex justify-between text-[9px] font-mono text-ash/40 mt-1.5">
                    <span>1.0x (Flat Burn)</span>
                    <span>1.7x (Fast Scaling)</span>
                    <span>2.5x (Hypergrowth)</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Results Side */}
            <div className="border border-white/[0.07] bg-[#0A0A0C]/90 p-8 rounded-lg flex flex-col justify-between min-h-[400px]">
              <div>
                <div className="font-mono text-[10px] uppercase tracking-[0.2em] text-ash/60 pb-3 border-b border-white/[0.07]">
                  Estimated Liquidation Date Diagnostic
                </div>

                <div className="mt-8 flex items-baseline gap-4">
                  <div className="font-display text-[72px] leading-none text-bone font-semibold tracking-tight">
                    {simResult.months}
                  </div>
                  <div className="font-mono text-xs uppercase tracking-wider text-ash">
                    Months of Runway
                  </div>
                </div>

                <div className="mt-8">
                  <div className="flex items-center gap-2 font-mono text-[10px] uppercase tracking-wider text-ash/80 mb-2">
                    <AlertTriangle className="size-3.5 text-signal" />
                    <span>Runway Classification</span>
                  </div>
                  <div className={`font-display text-[18px] font-medium ${simResult.colorClass}`}>
                    {simResult.classification}
                  </div>
                </div>

                <p className="mt-6 text-sm text-ash/80 leading-relaxed font-serif italic">
                  &ldquo;{simResult.warning}&rdquo;
                </p>
              </div>

              <div className="mt-8 pt-6 border-t border-white/[0.07] flex flex-wrap justify-between items-center gap-4 text-[10px] font-mono uppercase tracking-[0.15em] text-ash/50">
                <span>Diagnostic Engine v1.0.4</span>
                <span className="text-signal">Mathematical estimate only</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* NEW — BLOOMBERG-STYLE INTERACTIVE LEDGER */}
      <section className="section-y border-t border-white/[0.07] bg-[#070709]">
        <div className="mx-auto max-w-[1320px] px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
            <div>
              <div className="eyebrow">Autopsy Records</div>
              <h2 className="mt-2 font-display text-[clamp(2rem,4vw,3rem)] leading-none text-bone font-normal">
                Venture Capital Autopsy Ledger
              </h2>
            </div>

            {/* Table search controls */}
            <div className="relative max-w-sm w-full">
              <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 size-4 text-ash/60" />
              <input
                type="text"
                placeholder="Search ledger by name or sector..."
                value={ledgerSearch}
                onChange={(e) => setLedgerSearch(e.target.value)}
                className="w-full pl-10 pr-4 py-2.5 bg-white/[0.02] border border-white/[0.07] hover:border-white/[0.12] focus:border-signal focus:outline-none rounded text-xs font-mono tracking-wide placeholder-ash/40 text-bone transition-colors"
              />
            </div>
          </div>

          {/* Table Container */}
          <div className="border border-white/[0.06] bg-white/[0.01] rounded-lg overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full border-collapse text-left font-mono text-[11px] leading-none">
                <thead>
                  <tr className="border-b border-white/[0.08] bg-white/[0.02] text-ash/80 uppercase tracking-widest text-[9px] select-none">
                    <th className="py-4 px-6 font-medium">Company Name</th>
                    <th className="py-4 px-6 font-medium">Sector</th>
                    <th
                      onClick={() => toggleSort("funding")}
                      className="py-4 px-6 font-medium cursor-pointer hover:text-bone transition-colors"
                    >
                      <div className="flex items-center gap-1.5">
                        <span>Capital Burned</span>
                        <ArrowUpDown className="size-3 text-ash/45" />
                      </div>
                    </th>
                    <th
                      onClick={() => toggleSort("lifespan")}
                      className="py-4 px-6 font-medium cursor-pointer hover:text-bone transition-colors"
                    >
                      <div className="flex items-center gap-1.5">
                        <span>Lifespan</span>
                        <ArrowUpDown className="size-3 text-ash/45" />
                      </div>
                    </th>
                    <th
                      onClick={() => toggleSort("founded")}
                      className="py-4 px-6 font-medium cursor-pointer hover:text-bone transition-colors"
                    >
                      <div className="flex items-center gap-1.5">
                        <span>Founded</span>
                        <ArrowUpDown className="size-3 text-ash/45" />
                      </div>
                    </th>
                    <th className="py-4 px-6 font-medium text-right">Action</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-white/[0.04]">
                  {sortedLedger.length > 0 ? (
                    sortedLedger.map((s) => (
                      <tr key={s.slug} className="hover:bg-white/[0.02] transition-colors group">
                        <td className="py-4 px-6 text-bone font-medium font-sans text-sm select-all">
                          {s.name}
                        </td>
                        <td className="py-4 px-6 text-ash/80 uppercase tracking-wider text-[10px]">
                          {s.industry}
                        </td>
                        <td className="py-4 px-6 text-bone font-semibold select-all text-right sm:text-left">
                          {fmtMoney(s.funding)}
                        </td>
                        <td className="py-4 px-6 text-ash select-all">
                          {s.shutdown - s.founded} years
                        </td>
                        <td className="py-4 px-6 text-ash/60 select-all">{s.founded}</td>
                        <td className="py-4 px-6 text-right">
                          <Link
                            to="/startup/$slug"
                            params={{ slug: s.slug }}
                            className="inline-flex items-center gap-1 bg-white/[0.03] border border-white/[0.06] hover:bg-signal hover:text-bone hover:border-signal transition-all py-1.5 px-3 rounded uppercase tracking-widest text-[9px] text-bone font-semibold"
                          >
                            <span>Audit</span>
                            <ChevronRight className="size-3" />
                          </Link>
                        </td>
                      </tr>
                    ))
                  ) : (
                    <tr>
                      <td
                        colSpan={6}
                        className="py-12 text-center text-ash/50 font-mono text-[10px] uppercase tracking-wider"
                      >
                        No autopsies matching your criteria
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </section>

      {/* 4 — GRAVE EXPLORER / OBITUARIES FEED */}
      <section className="section-y border-t border-white/[0.07] bg-surface-1/10">
        <div className="mx-auto max-w-[1320px] px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
            <div>
              <div className="eyebrow">Registry Explorer</div>
              <h2 className="mt-2 font-display text-[clamp(2rem,4vw,3.2rem)] leading-none text-bone font-normal">
                Browse the Cemetery
              </h2>
            </div>

            {/* Industry Filter Controls */}
            <div className="flex items-center gap-3">
              <Filter className="size-3.5 text-ash" />
              <div className="flex flex-wrap gap-1.5">
                {homepageIndustries.map((ind) => (
                  <button
                    key={ind}
                    onClick={() => setSelectedIndustry(ind)}
                    className={`px-3 py-1.5 font-mono text-[9px] uppercase tracking-[0.15em] transition-all rounded ${
                      selectedIndustry === ind
                        ? "bg-signal text-bone font-semibold"
                        : "bg-white/[0.02] border border-white/[0.06] text-ash hover:text-bone hover:bg-white/[0.04]"
                    }`}
                  >
                    {ind}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Grid list of active tombstones */}
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {filteredTombstones.map((s) => (
              <Tombstone key={s.slug} s={s} />
            ))}
          </div>

          <div className="mt-12 text-center">
            <Link
              to="/explore"
              className="group inline-flex items-center gap-2.5 bg-white/[0.02] border border-white/[0.06] hover:bg-white/[0.04] px-8 py-3.5 text-[11px] font-semibold uppercase tracking-[0.24em] text-bone transition-all duration-300"
            >
              <span>Explore All {STARTUPS.length} Obituaries</span>
              <span>→</span>
            </Link>
          </div>
        </div>
      </section>

      {/* 5 — UNCOMPROMISING STATEMENT */}
      <section className="section-y border-t border-white/[0.07] bg-surface-1/40">
        <div className="mx-auto max-w-4xl px-8 text-center">
          <div className="inline-grid place-items-center size-12 rounded-full border border-white/[0.07] bg-white/[0.01] mb-8">
            <Plus className="size-4 text-signal rotate-45" />
          </div>
          <p className="font-display italic text-[clamp(1.6rem,2.8vw,2.4rem)] leading-relaxed text-bone/90">
            &ldquo;We do not romanticize failure. We study it under clean light. The cemetery holds
            the blueprints to the buildings that did not fall.&rdquo;
          </p>
          <div className="mt-10 font-mono text-[9px] uppercase tracking-[0.25em] text-ash">
            Deadicorn Editorial Board
          </div>
        </div>
      </section>
    </div>
  );
}
