import { useEffect, useState } from "react";

const SPARKS = Array.from({ length: 16 }, (_, i) => ({
  left: 8 + ((i * 23) % 84),
  top: 20 + ((i * 37) % 65),
  size: 2 + (i % 3),
  delay: i * 0.12,
}));

export default function PageLoader() {
  const [opening, setOpening] = useState(false);
  const [removed, setRemoved] = useState(false);

  useEffect(() => {
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const finish = () => {
      setOpening(true);
      document.body.style.overflow = prev;
      setTimeout(() => setRemoved(true), 1100);
    };

    const ready =
      document.readyState === "complete"
        ? Promise.resolve()
        : new Promise((res) => window.addEventListener("load", res, { once: true }));

    const minShow = new Promise((res) => setTimeout(res, 1000));
    const maxWait = new Promise((res) => setTimeout(res, 2200));

    Promise.race([Promise.all([ready, minShow]), maxWait]).then(finish);

    return () => {
      document.body.style.overflow = prev;
    };
  }, []);

  if (removed) return null;

  return (
    <div
      className="fixed inset-0 z-[99999] overflow-hidden"
      role="status"
      aria-live="polite"
      aria-label="Opening Arcana"
    >
      {/* Left curtain */}
      <div
        className={`loader-curtain absolute inset-y-0 left-0 w-1/2 bg-gradient-to-r from-[#09041a] via-[#160b36] to-[#22104a] transition-transform duration-[1000ms] ease-[cubic-bezier(.65,0,.35,1)] ${
          opening ? "-translate-x-full" : "translate-x-0"
        }`}
      >
        <div className="absolute inset-y-0 right-0 w-px bg-gradient-to-b from-transparent via-gold/70 to-transparent shadow-[0_0_18px_rgba(212,166,74,.85)]" />
      </div>

      {/* Right curtain */}
      <div
        className={`loader-curtain absolute inset-y-0 right-0 w-1/2 bg-gradient-to-l from-[#09041a] via-[#160b36] to-[#22104a] transition-transform duration-[1000ms] ease-[cubic-bezier(.65,0,.35,1)] ${
          opening ? "translate-x-full" : "translate-x-0"
        }`}
      >
        <div className="absolute inset-y-0 left-0 w-px bg-gradient-to-b from-transparent via-gold/70 to-transparent shadow-[0_0_18px_rgba(212,166,74,.85)]" />
      </div>

      {/* Center sigil (fades out as curtain opens) */}
      <div
        className={`pointer-events-none absolute inset-0 flex flex-col items-center justify-center transition-all duration-500 ${
          opening ? "scale-110 opacity-0" : "scale-100 opacity-100"
        }`}
      >
        {/* Gold/violet glow behind sigil */}
        <div className="absolute h-[55vmin] w-[55vmin] rounded-full bg-[radial-gradient(circle,rgba(154,98,232,.38),rgba(212,166,74,.14)_45%,transparent_72%)] blur-3xl" />

        {/* Rising golden sparks */}
        {SPARKS.map((s, i) => (
          <span
            key={i}
            className="loader-spark absolute rounded-full bg-gold shadow-[0_0_10px_rgba(212,166,74,1)]"
            style={{
              left: `${s.left}%`,
              top: `${s.top}%`,
              width: s.size,
              height: s.size,
              animationDelay: `${s.delay}s`,
            }}
          />
        ))}

        {/* Crescent medallion */}
        <div className="relative grid h-28 w-28 place-items-center rounded-full border border-gold/60 bg-night/50 shadow-[0_0_45px_rgba(212,166,74,.45),inset_0_0_25px_rgba(107,63,160,.5)] sm:h-36 sm:w-36">
          <span className="loader-moon font-title text-5xl leading-none text-gold sm:text-6xl">
            ☾
          </span>
          <span className="loader-star absolute -right-2 -top-1 text-base text-parchment sm:text-lg">
            ✦
          </span>
        </div>

        <h1 className="mt-5 font-title text-3xl text-gold sm:text-4xl">Arcana</h1>
        <p className="mt-1 font-display text-xs uppercase tracking-[0.34em] text-parchment/65 sm:text-sm">
          Lifting the veil
        </p>
      </div>
    </div>
  );
}