import { useLayoutEffect, useRef, useState } from "react";

// Shared building blocks so every content section looks like part of the same deck.
export const cardBox = "rounded-md border border-gold/40 bg-violet/60 p-6 outline outline-1 outline-gold/20 outline-offset-4";

export function Title({ id, children }) {
  return (
    <div className="text-center">
      <h2 id={id} className="font-title text-3xl sm:text-4xl">{children}</h2>
      <div className="mx-auto mt-4 flex max-w-xs items-center gap-3 text-gold/80" aria-hidden="true">
        <span className="h-px flex-1 bg-gradient-to-r from-transparent to-gold/70" />✦ ☾ ✦<span className="h-px flex-1 bg-gradient-to-l from-transparent to-gold/70" />
      </div>
    </div>
  );
}

export function Lead({ children }) {
  return <p className="mx-auto mt-5 max-w-3xl text-center text-xl leading-relaxed text-parchment/90">{children}</p>;
}

// Gold ring with a number or symbol inside
export function Medallion({ children, className = "" }) {
  return <span className={`flex h-14 w-14 shrink-0 items-center justify-center rounded-full border border-gold/60 bg-night/40 font-title text-2xl text-gold ${className}`} aria-hidden="true">{children}</span>;
}

export function Corner({ className = "" }) {
  return (
    <svg viewBox="0 0 48 48" className={`pointer-events-none absolute h-9 w-9 text-gold/80 ${className}`} aria-hidden="true" fill="none" stroke="currentColor" strokeLinecap="round">
      <path d="M4 30C4 14 14 4 30 4" strokeWidth="2.2" /><path d="M9 28C9 17 17 9 28 9" strokeWidth="1.1" opacity=".7" /><circle cx="8" cy="8" r="2.6" fill="currentColor" stroke="none" />
    </svg>
  );
}

// A card with a gold-foil rim (a 1px gradient border), a night-sky face, a soft violet glow and optional corner flourishes
export function FoilCard({ children, tint = "gold", corners = false, className = "", inner = "p-6" }) {
  const rim = tint === "crimson" ? "from-crimson/80 via-crimson/20 to-amethyst/50" : "from-gold/80 via-gold/15 to-amethyst/70";
  return (
    <div className={`group relative rounded-2xl bg-gradient-to-br ${rim} p-px transition-shadow duration-300 hover:shadow-[0_0_34px_rgba(212,166,74,.28)] ${className}`}>
      <div className={`relative h-full min-w-0 overflow-hidden rounded-[15px] bg-gradient-to-b from-[#26124f] via-[#160b33] to-[#0b0519] ${inner}`}>
        <span aria-hidden="true" className="pointer-events-none absolute -right-10 -top-10 h-32 w-32 rounded-full bg-amethyst/25 blur-2xl" />
        {corners && (<><Corner className="left-2 top-2" /><Corner className="right-2 top-2 -scale-x-100" /><Corner className="bottom-2 left-2 -scale-y-100" /><Corner className="bottom-2 right-2 -scale-100" /></>)}
        <div className="relative">{children}</div>
      </div>
    </div>
  );
}

// Alchemical element symbols: fire, water, air, earth, spirit
export function ElementGlyph({ kind, className = "h-6 w-6" }) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" strokeLinecap="round">
      {(kind === "fire" || kind === "air") && <path d="M12 4L21 19H3z" />}
      {(kind === "water" || kind === "earth") && <path d="M12 20L3 5h18z" />}
      {kind === "air" && <path d="M7 13h10" />}
      {kind === "earth" && <path d="M7 11h10" />}
      {kind === "spirit" && <><circle cx="12" cy="12" r="8" /><circle cx="12" cy="12" r="2.2" fill="currentColor" /></>}
    </svg>
  );
}

// Questions and answers: gold-rimmed, numbered, glowing when open
export function Accordion({ items }) {
  return (
    <div className="grid gap-3 text-left xl:grid-cols-2 xl:items-start">
      {items.map(([q, a], i) => (
        <details key={q} className="group rounded-xl border border-gold/30 bg-gradient-to-r from-[#1d0f40] to-[#120828] px-4 py-4 transition open:border-gold/70 open:shadow-[0_0_28px_rgba(212,166,74,.18)] sm:px-5">
          <summary className="flex cursor-pointer list-none items-center gap-4 font-display text-lg leading-snug text-gold [&::-webkit-details-marker]:hidden">
            <span aria-hidden="true" className="grid h-9 w-9 shrink-0 place-items-center rounded-full border border-gold/50 text-sm text-gold/90">{String(i + 1).padStart(2, "0")}</span>
            <span className="min-w-0 flex-1">{q}</span>
            <span aria-hidden="true" className="text-3xl leading-none transition-transform duration-300 group-open:rotate-45">+</span>
          </summary>
          <p className="mt-3 max-w-4xl pl-0 text-xl leading-relaxed text-parchment/90 sm:pl-[3.25rem]">{a}</p>
        </details>
      ))}
    </div>
  );
}

// Counts up to a number when it scrolls into view (shows the final number at once if motion is reduced)
export function CountUp({ to, className = "" }) {
  const [v, setV] = useState(to);
  const ref = useRef(null);
  useLayoutEffect(() => {
    if (!ref.current || !window.IntersectionObserver || window.matchMedia?.("(prefers-reduced-motion: reduce)")?.matches) return;
    setV(0);
    let raf;
    const io = new window.IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return;
      io.disconnect();
      const t0 = performance.now();
      const tick = () => { const p = Math.min(1, (performance.now() - t0) / 1400); setV(Math.round(to * (1 - (1 - p) ** 3))); if (p < 1) raf = requestAnimationFrame(tick); };
      raf = requestAnimationFrame(tick);
    });
    io.observe(ref.current);
    return () => { io.disconnect(); cancelAnimationFrame(raf); };
  }, [to]);
  return <span ref={ref} className={className}>{v}</span>;
}
