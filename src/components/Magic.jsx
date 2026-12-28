import { useEffect, useMemo } from "react";

const rnd = (i, k) => { const x = Math.sin(i * 12.9898 + k * 78.233) * 43758.5453; return x - Math.floor(x); };
const reduced = () => !!window.matchMedia?.("(prefers-reduced-motion: reduce)")?.matches;

// Living night sky behind the whole site: twinkling stars, drifting sigils, a rare shooting star
export function Ambient() {
  const stars = useMemo(() => Array.from({ length: 34 }, (_, i) => ({ x: rnd(i, 1) * 100, y: rnd(i, 2) * 100, s: 1 + rnd(i, 3) * 2, d: rnd(i, 4) * 6, t: 3 + rnd(i, 5) * 4 })), []);
  const sigils = useMemo(() => ["☾", "✦", "✧", "✶", "☾", "✦", "✧", "✶"].map((g, i) => ({ g, x: 6 + rnd(i, 7) * 88, s: 16 + rnd(i, 8) * 16, t: 26 + rnd(i, 9) * 22, d: -rnd(i, 10) * 40 })), []);
  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-0 overflow-hidden">
      {stars.map((p, i) => <span key={i} className="amb-star" style={{ left: `${p.x}%`, top: `${p.y}%`, width: p.s, height: p.s, animationDelay: `${p.d}s`, animationDuration: `${p.t}s` }} />)}
      {sigils.map((p, i) => <span key={i} className="sigil" style={{ left: `${p.x}%`, fontSize: p.s, animationDuration: `${p.t}s`, animationDelay: `${p.d}s` }}>{p.g}</span>)}
      <span className="shoot" style={{ left: "12%", top: "10%" }} />
      <span className="shoot" style={{ left: "55%", top: "4%", animationDelay: "5s", animationDuration: "14s" }} />
    </div>
  );
}

// Gold sparkles follow the mouse and burst on every click or tap
export function Sparkles() {
  useEffect(() => {
    if (reduced()) return;
    let last = 0, n = 0;
    const spawn = (x, y, burst) => {
      if (n > 44) return;
      const el = document.createElement("span");
      const a = Math.random() * Math.PI * 2, d = burst ? 28 + Math.random() * 52 : 6 + Math.random() * 16;
      el.className = "spark";
      el.textContent = Math.random() < 0.5 ? "✦" : "✧";
      el.style.cssText = `left:${x}px;top:${y}px;--dx:${Math.cos(a) * d}px;--dy:${Math.sin(a) * d + (burst ? 0 : 14)}px;font-size:${burst ? 10 + Math.random() * 10 : 7 + Math.random() * 7}px`;
      n++;
      el.addEventListener("animationend", () => { el.remove(); n--; });
      document.body.appendChild(el);
    };
    const move = (e) => { if (e.pointerType === "touch") return; const t = performance.now(); if (t - last < 45) return; last = t; spawn(e.clientX, e.clientY, false); };
    const down = (e) => { for (let i = 0; i < 9; i++) spawn(e.clientX, e.clientY, true); };
    window.addEventListener("pointermove", move);
    window.addEventListener("pointerdown", down);
    return () => { window.removeEventListener("pointermove", move); window.removeEventListener("pointerdown", down); };
  }, []);
  return null;
}

// Slowly turning celestial wheel (outer ring clockwise, inner star counter-clockwise)
export function Astrolabe({ className = "" }) {
  const rom = ["I", "II", "III", "IV", "V", "VI", "VII", "VIII", "IX", "X", "XI", "XII"];
  const at = (r, a) => [r * Math.cos(a), r * Math.sin(a)];
  return (
    <svg viewBox="-200 -200 400 400" className={className} aria-hidden="true">
      <defs><radialGradient id="astro-glow"><stop offset="0" stopColor="#9a62e8" stopOpacity=".5" /><stop offset="1" stopColor="#9a62e8" stopOpacity="0" /></radialGradient></defs>
      <circle r="198" fill="url(#astro-glow)" />
      <g className="spin-cw" stroke="#d4a64a" fill="none">
        <circle r="190" strokeWidth="2.5" /><circle r="152" strokeWidth="1.2" />
        {Array.from({ length: 72 }, (_, i) => { const a = (i * Math.PI) / 36, l = i % 6 === 0 ? 14 : 7; const [x1, y1] = at(190, a), [x2, y2] = at(190 - l, a); return <line key={i} x1={x1} y1={y1} x2={x2} y2={y2} strokeWidth="1.4" />; })}
        {rom.map((t, i) => { const [x, y] = at(171, (i - 2) * (Math.PI / 6)); return <text key={t} x={x} y={y + 5} textAnchor="middle" fontFamily="Cinzel, serif" fontSize="14" fill="#d4a64a" stroke="none">{t}</text>; })}
      </g>
      <g className="spin-ccw" stroke="#f1e4c8" fill="none" opacity=".8">
        <circle r="126" strokeWidth="1.2" strokeDasharray="2 7" strokeLinecap="round" />
        <rect x="-78" y="-78" width="156" height="156" strokeWidth="1.4" /><rect x="-78" y="-78" width="156" height="156" strokeWidth="1.4" transform="rotate(45)" />
        {[0, 45, 90, 135, 180, 225, 270, 315].map((d) => { const [x, y] = at(110, (d * Math.PI) / 180); return <circle key={d} cx={x} cy={y} r="4" fill="#d4a64a" stroke="none" />; })}
      </g>
    </svg>
  );
}
