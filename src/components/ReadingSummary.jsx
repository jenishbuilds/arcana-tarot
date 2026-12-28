import { useState } from "react";

function Corner({ className }) {
  return (
    <svg viewBox="0 0 48 48" className={`pointer-events-none absolute h-12 w-12 text-gold ${className}`} aria-hidden="true" fill="none" stroke="currentColor" strokeLinecap="round">
      <path d="M4 30C4 14 14 4 30 4" strokeWidth="2" /><path d="M9 28C9 17 17 9 28 9" strokeWidth="1" opacity=".7" /><circle cx="8" cy="8" r="2.4" fill="currentColor" stroke="none" />
    </svg>
  );
}

// Readable sizes: Cormorant Garamond has small letters, so body text starts at 20px and labels at 14px or more
const tile = "rounded-lg border border-gold/40 bg-night/40 p-4 text-center";
const tileLabel = "font-display text-sm uppercase tracking-[.14em] text-gold";
const tileValue = "mt-1 font-display text-2xl text-parchment";
const tileNote = "mt-1 text-lg leading-snug text-parchment/80";
const face = (c) => `aspect-[300/527] w-full object-cover ${c.reversed ? "rotate-180" : ""}`;

// "Your reading as a whole": cards at a glance, insight tiles, key themes, a guide card and one concrete step
export default function ReadingSummary({ summary: s, delay = 0.4 }) {
  const [copied, setCopied] = useState(false);
  const { total, major, reversed, element } = s.stats;
  const pct = Math.round((reversed / total) * 100);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(`Your reading as a whole\n\n${s.question ? `Question: ${s.question}\n\n` : ""}Situation: ${s.situation}\n\nThe way forward: ${s.solution}`);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch { /* clipboard blocked: nothing to do */ }
  };

  return (
    <section aria-labelledby="whole" style={{ animationDelay: `${delay}s` }}
      className="relative overflow-hidden rounded-2xl border border-gold/50 bg-gradient-to-b from-[#2d1660]/80 via-violet/80 to-night/90 p-6 shadow-[0_0_60px_rgba(107,63,160,.35)] motion-safe:animate-[rise_.9s_cubic-bezier(.2,.8,.2,1)_both] sm:p-10">
      <Corner className="left-3 top-3" /><Corner className="right-3 top-3 -scale-x-100" /><Corner className="bottom-3 left-3 -scale-y-100" /><Corner className="bottom-3 right-3 -scale-100" />

      <h2 id="whole" className="text-center font-title text-3xl sm:text-4xl">Your Reading as a Whole</h2>
      <p className="mt-2 text-center text-gold/70" aria-hidden="true">✦ ☾ ✦</p>

      {/* Cards at a glance */}
      <ul className="mt-8 flex flex-wrap justify-center gap-x-5 gap-y-6" aria-label="Your cards">
        {s.cards.map((c) => (
          <li key={c.position} className="w-20 text-center sm:w-28">
            <div className="overflow-hidden rounded-[6%/3.5%] ring-1 ring-gold/60 shadow-[0_0_14px_rgba(212,166,74,.3)]">
              <img src={c.card.image} alt={`${c.card.name}${c.reversed ? " (reversed)" : ""}`} className={face(c)} />
            </div>
            <span className="mt-2 block font-display text-sm leading-tight text-gold sm:text-base">{c.position}</span>
          </li>
        ))}
      </ul>

      {/* Insight tiles */}
      <dl className="mt-10 grid grid-cols-2 gap-4 lg:grid-cols-4">
        <div className={tile}>
          <dt className={tileLabel}>Energy</dt>
          <dd className={tileValue}>{s.tone.label}</dd>
          <dd className="relative mx-4 mt-3 h-2 rounded-full bg-gradient-to-r from-[#7fd6a8] via-gold to-crimson" aria-hidden="true">
            <span className="absolute top-1/2 h-4 w-4 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-parchment bg-night" style={{ left: `${Math.min(94, Math.max(6, pct))}%` }} />
          </dd>
          <dd className={tileNote}>{pct === 0 ? "Open and moving" : pct > 50 ? "Turned inward" : "Mostly forward"}</dd>
        </div>
        <div className={tile}><dt className={tileLabel}>Major Arcana</dt><dd className={tileValue}>{major} of {total}</dd><dd className={tileNote}>{major >= total / 2 && major > 0 ? "Big life themes" : "Everyday focus"}</dd></div>
        <div className={tile}><dt className={tileLabel}>Reversed</dt><dd className={tileValue}>{reversed} of {total}</dd><dd className={tileNote}>{reversed ? "Inward or blocked" : "All flowing"}</dd></div>
        <div className={tile}><dt className={tileLabel}>Leading element</dt><dd className={tileValue}>{element.name}</dd><dd className={tileNote}>{element.note}</dd></div>
      </dl>

      {/* Situation */}
      <div className="mt-12">
        <h3 className="flex items-center gap-3 font-display text-2xl text-gold"><span aria-hidden="true" className="text-3xl">☾</span> Your situation</h3>
        {s.question && (
          <blockquote className="mt-4 border-l-2 border-gold/60 pl-4 text-xl italic leading-relaxed text-parchment/90">
            “{s.question}”{s.context && <span className="mt-1 block text-lg not-italic text-parchment/75">{s.context}</span>}
          </blockquote>
        )}
        <p className="mt-4 text-xl leading-relaxed">{s.situation}</p>
        <ul className="mt-6 space-y-4" aria-label="Key themes">
          {s.themes.map((t) => (
            <li key={t.position} className="flex gap-3 border-t border-gold/20 pt-4 first:border-0 first:pt-0">
              <span aria-hidden="true" className="mt-1 text-xl text-gold">✦</span>
              <div>
                <p className="font-display text-lg text-gold">{t.position}</p>
                <p className="mt-1 text-xl leading-snug text-parchment/90"><span className="text-parchment">{t.name}</span>: {t.text}</p>
              </div>
            </li>
          ))}
        </ul>
      </div>

      {/* The way forward */}
      <div className="mt-12 rounded-xl border border-gold/40 bg-night/40 p-5 sm:p-7">
        <h3 className="flex items-center gap-3 font-display text-2xl text-gold"><span aria-hidden="true" className="text-3xl">✦</span> The way forward</h3>
        <div className="mt-5 flex flex-col items-center gap-6 sm:flex-row sm:items-start">
          <figure className="w-28 shrink-0 text-center sm:w-36">
            <div className="overflow-hidden rounded-[6%/3.5%] ring-2 ring-gold shadow-[0_0_28px_rgba(212,166,74,.5)]">
              <img src={s.guide.card.image} alt={s.guide.name} className={face(s.guide)} />
            </div>
            <figcaption className="mt-2 font-display text-base uppercase tracking-[.14em] text-gold">Your guide</figcaption>
          </figure>
          <div className="text-left">
            <p className="font-display text-2xl text-parchment">{s.guide.name}</p>
            <div className="mt-4 rounded-md border-l-4 border-gold bg-gold/10 p-4">
              <p className="font-display text-base uppercase tracking-[.14em] text-gold">This week’s step</p>
              <p className="mt-1 text-xl leading-relaxed">{s.step}</p>
            </div>
            <p className="mt-4 flex gap-2 text-lg italic leading-relaxed text-parchment/85"><span aria-hidden="true" className="not-italic text-gold">☾</span>{s.closing}</p>
          </div>
        </div>
      </div>

      <div className="mt-10 text-center">
        <button type="button" onClick={copy} className="rounded-full border border-gold/70 px-8 py-3 font-display text-lg text-gold transition hover:border-gold hover:bg-gold/10">
          {copied ? "✓ Copied" : "Copy my reading"}
        </button>
        <span role="status" className="sr-only">{copied ? "Reading copied to clipboard" : ""}</span>
      </div>
    </section>
  );
}
