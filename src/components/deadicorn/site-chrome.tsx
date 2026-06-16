import { Link, useRouterState } from "@tanstack/react-router";
import { useEffect, useState, type ReactNode } from "react";
import { CommandPalette } from "./command-palette";
import { cn } from "@/lib/utils";

const NAV = [
  { to: "/", label: "Index" },
  { to: "/explore", label: "Ecosystem" },
  { to: "/lessons", label: "Lessons" },
  { to: "/compare", label: "Compare" },
];

export function SiteChrome({ children }: { children: ReactNode }) {
  const [paletteOpen, setPaletteOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const pathname = useRouterState({ select: (s) => s.location.pathname });

  useEffect(() => {
    function onKey(e: KeyboardEvent) {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setPaletteOpen((v) => !v);
      }
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  useEffect(() => {
    function onScroll() {
      setScrolled(window.scrollY > 16);
    }
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <div className="relative min-h-screen text-foreground">
      <header className="sticky top-0 z-40 w-full">
        <div
          className={cn(
            "absolute inset-0 transition-colors duration-300",
            scrolled ? "backdrop-blur-xl bg-background/80" : "bg-transparent",
          )}
        />
        <div
          className={cn(
            "absolute inset-x-0 bottom-0 h-px transition-opacity duration-300",
            scrolled ? "opacity-100 bg-[var(--hairline)]" : "opacity-0",
          )}
        />
        <div className="relative mx-auto flex h-16 max-w-[1320px] items-center gap-10 px-8">
          <Link to="/" className="flex items-baseline gap-2.5">
            <LogoMark size={22} />
            <span className="font-display text-[20px] leading-none tracking-[-0.01em] text-bone">
              Deadicorn<span className="text-signal">.</span>
            </span>
          </Link>
          <nav className="hidden md:flex items-center gap-1">
            {NAV.map((n) => {
              const active = n.to === "/" ? pathname === "/" : pathname.startsWith(n.to);
              return (
                <Link
                  key={n.to}
                  to={n.to}
                  className={cn(
                    "group relative px-3 py-2 text-[11px] font-medium uppercase tracking-[0.18em] transition-colors",
                    active ? "text-bone" : "text-ash hover:text-bone",
                  )}
                >
                  <span className="relative inline-block">
                    {n.label}
                    <span
                      className={cn(
                        "pointer-events-none absolute left-0 right-0 -bottom-1 h-px origin-left transition-transform duration-[420ms] ease-out",
                        active
                          ? "bg-signal scale-x-100"
                          : "bg-signal scale-x-0 group-hover:scale-x-100",
                      )}
                    />
                  </span>
                </Link>
              );
            })}
          </nav>
          <div className="ml-auto flex items-center gap-2">
            <button
              onClick={() => setPaletteOpen(true)}
              className="group hidden sm:flex items-center gap-2.5 hairline px-3 py-1.5 transition-colors hover:border-[var(--hairline-strong)] min-w-[200px]"
            >
              <SearchIcon className="size-3.5 text-ash" />
              <span className="flex-1 text-left text-[12px] text-ash group-hover:text-bone/80 transition-colors">
                Search
              </span>
              <kbd className="inline-flex items-center gap-0.5 px-1.5 py-0.5 text-[10px] font-mono text-ash">
                ⌘K
              </kbd>
            </button>
            <button
              onClick={() => setPaletteOpen(true)}
              className="sm:hidden grid place-items-center size-9 hairline text-bone"
              aria-label="Search"
            >
              <SearchIcon className="size-4" />
            </button>
            <Link
              to="/explore"
              className="group hidden md:inline-flex items-center gap-2 px-3 py-2 text-[11px] font-semibold uppercase tracking-[0.22em] text-bone underline-draw"
            >
              <span>Enter</span>
              <span
                aria-hidden
                className="inline-block transition-transform duration-300 group-hover:translate-x-1"
              >
                →
              </span>
            </Link>
          </div>
        </div>
      </header>
      <main>{children}</main>
      <Footer />
      <CommandPalette open={paletteOpen} onOpenChange={setPaletteOpen} />
    </div>
  );
}

function Footer() {
  return (
    <footer className="relative mt-32 hairline-t">
      <div className="mx-auto max-w-[1320px] px-8 py-14">
        <div className="grid gap-10 md:grid-cols-[1.6fr_1fr_1fr]">
          <div>
            <div className="flex items-baseline gap-2.5">
              <LogoMark size={22} />
              <span className="font-display text-[22px] leading-none tracking-[-0.01em] text-bone">
                Deadicorn<span className="text-signal">.</span>
              </span>
            </div>
            <p className="mt-5 max-w-sm text-[13px] leading-relaxed text-ash">
              An editorial archive of failed startups.
            </p>
          </div>
          <FooterCol
            title="Explore"
            links={[
              ["Ecosystem", "/explore"],
              ["Lessons", "/lessons"],
              ["Compare", "/compare"],
            ]}
          />
          <FooterCol
            title="Featured"
            links={[
              ["Quibi", "/startup/quibi"],
              ["MoviePass", "/startup/moviepass"],
              ["Theranos", "/startup/theranos"],
            ]}
          />
        </div>
        <div className="mt-12 hairline-t pt-6 flex flex-wrap items-center justify-between gap-3 text-[10px] font-mono uppercase tracking-[0.22em] text-ash">
          <div>© {new Date().getFullYear()} Deadicorn</div>
          <div>An editorial archive</div>
        </div>
      </div>
    </footer>
  );
}

function FooterCol({ title, links }: { title: string; links: [string, string][] }) {
  return (
    <div>
      <div className="eyebrow">{title}</div>
      <ul className="mt-4 space-y-2.5">
        {links.map(([label, to]) => (
          <li key={label}>
            <Link to={to} className="text-[14px] text-bone/80 hover:text-signal transition-colors">
              {label}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}

export function LogoMark({ size = 22 }: { size?: number }) {
  return (
    <span
      className="relative inline-grid place-items-center"
      style={{ width: size, height: size }}
      aria-hidden
    >
      <svg viewBox="0 0 32 32" width={size} height={size} fill="none" className="text-bone">
        <path d="M6 28 V14 a10 10 0 0 1 20 0 V28 Z" stroke="currentColor" strokeWidth="1.4" />
        <path d="M3 28 H29" stroke="currentColor" strokeWidth="1.4" strokeLinecap="square" />
        <path d="M16 10 V20 M12 14 H20" stroke="#c1272d" strokeWidth="1.6" strokeLinecap="square" />
      </svg>
    </span>
  );
}

function SearchIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      className={className}
    >
      <circle cx="11" cy="11" r="7" />
      <path d="m20 20-3.5-3.5" strokeLinecap="round" />
    </svg>
  );
}
