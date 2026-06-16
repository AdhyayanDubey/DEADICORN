import { createFileRoute } from "@tanstack/react-router";
import { STARTUPS } from "@/data/startups";
import { useMemo } from "react";

export const Route = createFileRoute("/lessons")({
  head: () => ({
    meta: [
      { title: "Lessons Vault — Deadicorn" },
      {
        name: "description",
        content: "Collectible insights extracted from billion-dollar failures.",
      },
      { property: "og:title", content: "Lessons Vault — Deadicorn" },
    ],
  }),
  component: Lessons,
});

type LessonCard = { lesson: string; from: string; slug: string; industry: string };

function Lessons() {
  const cards = useMemo<LessonCard[]>(() => {
    const out: LessonCard[] = [];
    STARTUPS.forEach((s) =>
      s.lessons.forEach((l) =>
        out.push({ lesson: l, from: s.name, slug: s.slug, industry: s.industry }),
      ),
    );
    return out;
  }, []);
  return (
    <div className="mx-auto max-w-[1400px] px-6 pt-16 pb-24">
      <div className="text-[11px] font-mono uppercase tracking-[0.25em] text-muted-foreground">
        <span className="mr-2 inline-block size-1.5 rounded-full bg-gradient-primary align-middle" />
        Lessons Vault
      </div>
      <h1 className="mt-3 max-w-3xl text-[clamp(2rem,5vw,4rem)] font-semibold tracking-tight leading-[1]">
        Wisdom <span className="text-gradient">paid for</span> by other founders.
      </h1>
      <div className="mt-12 columns-1 sm:columns-2 lg:columns-3 xl:columns-4 gap-4 [column-fill:_balance]">
        {cards.map((c, i) => (
          <article
            key={i}
            className="mb-4 break-inside-avoid relative overflow-hidden rounded-2xl border border-white/[0.06] bg-[linear-gradient(180deg,#141418,#0E0E12)] p-5"
          >
            <div className="absolute -top-12 -right-12 size-32 rounded-full bg-gradient-primary opacity-20 blur-2xl" />
            <div className="relative">
              <div className="text-[10px] uppercase tracking-[0.2em] text-muted-foreground">
                Lesson · {String(i + 1).padStart(3, "0")}
              </div>
              <p className="mt-3 text-[15px] leading-snug font-medium">“{c.lesson}”</p>
              <div className="mt-4 flex items-center justify-between text-xs">
                <span className="text-muted-foreground">
                  from <span className="text-foreground">{c.from}</span>
                </span>
                <span className="font-mono text-muted-foreground">{c.industry}</span>
              </div>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
