"use client";

import { useEffect, useId, useRef, useState } from "react";
import { ChevronDown } from "lucide-react";
import type { Module } from "@/content/programmes/decm";
import { isTodoClient } from "@/content/todo";

/**
 * Curriculum spread (PRD 5.3): two facing "pages" of a printed book on desktop
 * (modules 1-4 and 5-8), one continuous ordered list on mobile.
 *
 * M9 runs once when 30% is visible: the right page swings open about its left
 * edge and the leader dots draw in left-to-right with a 40ms stagger. M10: each
 * module is an `aria-expanded` button whose topics reveal via a grid-rows
 * accordion. Both are disabled on mobile and under reduced motion.
 *
 * Pages render in their final (open, dots-shown) state by default, so with no
 * JS or reduced motion the content is fully visible; the animation only arms
 * after the client decides it should play.
 */
type Phase = "static" | "armed" | "revealed";

function resolveMonth(marker: Module["monthMarker"]): {
  label: string;
  confirmed: boolean;
} {
  if (isTodoClient(marker)) return { label: "TBC", confirmed: false };
  return { label: marker, confirmed: true };
}

export function CurriculumSpread({ modules }: { modules: readonly Module[] }) {
  const ref = useRef<HTMLDivElement>(null);
  const [phase, setPhase] = useState<Phase>("static");

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const shouldAnimate =
      window.matchMedia("(min-width: 1024px)").matches &&
      !window.matchMedia("(prefers-reduced-motion: reduce)").matches &&
      "IntersectionObserver" in window;
    if (!shouldAnimate) return;

    let observer: IntersectionObserver | undefined;
    // Arm the pre-animation state after first paint (keeps content visible with
    // no JS), then reveal once 30% of the spread scrolls into view.
    const raf = requestAnimationFrame(() => {
      setPhase("armed");
      observer = new IntersectionObserver(
        (entries) => {
          if (entries.some((e) => e.isIntersecting)) {
            setPhase("revealed");
            observer?.disconnect();
          }
        },
        { threshold: 0.3 },
      );
      observer.observe(el);
    });

    return () => {
      cancelAnimationFrame(raf);
      observer?.disconnect();
    };
  }, []);

  const left = modules.filter((m) => m.number <= 4);
  const right = modules.filter((m) => m.number > 4);

  const rightPageStyle: React.CSSProperties =
    phase === "armed"
      ? { transform: "rotateY(-14deg)", transformOrigin: "left center" }
      : phase === "revealed"
        ? {
            transform: "rotateY(0deg)",
            transformOrigin: "left center",
            transition: "transform 700ms var(--ease-out)",
          }
        : {};

  const leaderStyle = (index: number): React.CSSProperties =>
    phase === "armed"
      ? { clipPath: "inset(0 100% 0 0)" }
      : phase === "revealed"
        ? {
            clipPath: "inset(0 0 0 0)",
            transition: `clip-path 500ms var(--ease-out) ${index * 40}ms`,
          }
        : {};

  return (
    <div ref={ref} className="spread relative">
      <div className="grid gap-6 lg:grid-cols-2 lg:gap-0">
        <Page
          pageNumber="iv"
          modules={left}
          firstIndex={0}
          leaderStyle={leaderStyle}
        />
        <Page
          pageNumber="v"
          modules={right}
          firstIndex={left.length}
          leaderStyle={leaderStyle}
          style={rightPageStyle}
        />
      </div>
      {/* Gutter shadow down the spine — desktop only. */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 left-1/2 hidden w-12 -translate-x-1/2 lg:block"
        style={{ background: "var(--gutter-shadow)" }}
      />
    </div>
  );
}

function Page({
  pageNumber,
  modules,
  firstIndex,
  leaderStyle,
  style,
}: {
  pageNumber: string;
  modules: readonly Module[];
  firstIndex: number;
  leaderStyle: (index: number) => React.CSSProperties;
  style?: React.CSSProperties;
}) {
  return (
    <ol className="spread-page px-6 py-8 sm:px-10 sm:py-10" style={style}>
      {modules.map((m, i) => (
        <ModuleEntry
          key={m.number}
          module={m}
          leaderStyle={leaderStyle(firstIndex + i)}
        />
      ))}
      <li className="spread-foot mt-6 text-right" aria-hidden="true">
        {pageNumber}
      </li>
    </ol>
  );
}

function ModuleEntry({
  module: m,
  leaderStyle,
}: {
  module: Module;
  leaderStyle: React.CSSProperties;
}) {
  const [open, setOpen] = useState(false);
  const panelId = useId();
  const month = resolveMonth(m.monthMarker);

  return (
    <li className="border-b border-[color:var(--color-line)] py-3 last:border-0">
      <button
        type="button"
        aria-expanded={open}
        aria-controls={panelId}
        onClick={() => setOpen((v) => !v)}
        className="btn group flex w-full flex-col text-left"
      >
        <span className="flex w-full items-baseline">
          <span
            className="mr-3 shrink-0 tabular-nums text-[color:var(--color-burnished)]"
            style={{ fontFamily: "var(--font-display)" }}
          >
            {m.number}
          </span>
          <span className="font-bold text-[color:var(--color-navy)]">
            {m.title}
          </span>
          <span className="leader" aria-hidden="true" style={leaderStyle} />
          <span
            className={`shrink-0 tabular-nums ${month.confirmed ? "text-[color:var(--color-slate)]" : "text-[color:var(--color-slate)]/70 italic"}`}
            title={month.confirmed ? undefined : "Month to be confirmed"}
          >
            {month.label}
          </span>
          <ChevronDown
            className="ml-3 shrink-0 text-[color:var(--color-slate)]"
            size={18}
            aria-hidden="true"
            style={{
              transform: open ? "rotate(180deg)" : "none",
              transition: "transform var(--dur-ui) var(--ease-out)",
            }}
          />
        </span>
        <span className="mt-1 block pr-7 text-[color:var(--color-slate)]">
          {m.description}
        </span>
      </button>

      <div id={panelId} className="acc-panel" data-open={open}>
        <div>
          <ul className="list-disc space-y-1 pt-3 pr-7 pl-10 text-[color:var(--color-slate)]">
            {m.topics.map((t, i) =>
              isTodoClient(t) ? (
                <li key={i} className="list-none italic opacity-80">
                  {t.note}
                </li>
              ) : (
                <li key={i}>{t}</li>
              ),
            )}
          </ul>
        </div>
      </div>
    </li>
  );
}
