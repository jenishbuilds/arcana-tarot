import { useRef } from "react";

// Illuminated gold-foil tarot cards for the reading pages: violet night sky, gold filigree, a celestial medallion,
// and a 3D tilt with a holographic shine that follows the pointer. Same family as the card back.
const CREAM = "#f1e4c8", BG = "#12082a", CRIMSON = "#c0364c";
const stars = [[20, 44], [80, 40], [17, 100], [84, 104], [28, 126], [72, 124], [14, 70], [86, 72]];

const spark = (x, y, r = 3, key) => (
  <path key={key} d={`M${x} ${y - r}L${x + r * 0.28} ${y - r * 0.28}L${x + r} ${y}L${x + r * 0.28} ${y + r * 0.28}L${x} ${y + r}L${x - r * 0.28} ${y + r * 0.28}L${x - r} ${y}L${x - r * 0.28} ${y - r * 0.28}Z`} fill={CREAM} />
);

function Icon({ name }) {
  const g = { fill: "none", stroke: "url(#lc-gold)", strokeWidth: 1.9, strokeLinecap: "round", strokeLinejoin: "round" };
  const gold = "url(#lc-gold)";
  switch (name) {
    case "sun":
      return (
        <g>
          {Array.from({ length: 16 }, (_, i) => {
            const a = (i * Math.PI) / 8, tip = i % 2 ? 23 : 31, d = i % 2 ? 0.16 : 0.13;
            const p = (r, da) => `${50 + r * Math.cos(a + da)},${82 + r * Math.sin(a + da)}`;
            return <polygon key={i} points={`${p(15, -d)} ${p(tip, 0)} ${p(15, d)}`} fill={gold} />;
          })}
          <circle cx="50" cy="82" r="11" fill={gold} />
          <circle cx="50" cy="82" r="7.5" fill="none" stroke={BG} strokeWidth="1.2" />
          <path d="M46 80q1.5-2 3 0M51 80q1.5-2 3 0M46.5 86q3.5 3 7 0" {...g} stroke={BG} strokeWidth="1.2" />
        </g>
      );
    case "moon":
      return (
        <g>
          <path d="M49.01 58.02A26 26 0 1 0 71.40 95.33A22 22 0 0 1 49.01 58.02Z" fill={gold} />
          {spark(68, 66, 4)}{spark(73, 96, 2.6)}{spark(33, 60, 2.4)}
          <circle cx="38" cy="108" r="1.4" fill={CREAM} />
        </g>
      );
    case "tower":
      return (
        <g>
          <path d="M39 112V68h22v44z" fill="#1d0e3d" {...g} />
          <path d="M36 68h28M39 68v-9h5v5h4v-5h4v5h4v-5h5v9" {...g} />
          <path d="M39 80h22M39 92h22M47 80v12M55 92v20" {...g} strokeWidth="1" opacity=".7" />
          <path d="M46 100h8v12h-8z" {...g} strokeWidth="1.2" />
          <polygon points="72,52 60,76 67,76 58,98 78,68 70,68 76,52" fill={CREAM} />
          <circle cx="30" cy="96" r="2" fill={gold} /><circle cx="26" cy="108" r="1.5" fill={gold} /><circle cx="76" cy="108" r="2" fill={gold} />
          {spark(28, 62, 2.6)}
        </g>
      );
    case "scales":
      return (
        <g>
          <path d="M50 58v50M38 108h24M44 108q6-6 12 0" {...g} />
          <circle cx="50" cy="55" r="3" fill={gold} />
          <path d="M28 64q22-8 44 0" {...g} />
          <path d="M28 64l-6 20M28 64l6 20M72 64l-6 20M72 64l6 20" {...g} strokeWidth="1" />
          <path d="M20 84h18q-9 12-18 0zM62 84h18q-9 12-18 0z" fill={gold} />
        </g>
      );
    case "fork":
      return (
        <g>
          <path d="M50 108V90" {...g} strokeWidth="2.4" />
          <path d="M50 90Q50 78 36 68M50 90Q50 78 64 68" {...g} strokeWidth="2.4" />
          <polygon points="31,64 41,66 35,74" fill={gold} /><polygon points="69,64 59,66 65,74" fill={gold} />
          <circle cx="50" cy="109" r="2.4" fill={gold} />
          {spark(32, 54, 3)}{spark(68, 54, 3)}{spark(50, 62, 2.2)}
          
        </g>
      );
    case "heart":
      return (
        <g>
          <path d="M50 106C24 88 26 64 41 64C46 64 50 68 50 72C50 68 54 64 59 64C74 64 76 88 50 106Z" fill={CRIMSON} stroke={gold} strokeWidth="2" strokeLinejoin="round" />
          <path d="M37 72q-5 4-3 12" {...g} stroke={CREAM} strokeWidth="1.4" opacity=".8" />
          <path d="M26 100q24 14 48 0" {...g} strokeWidth="1.4" />
          <path d="M28 100L71 67" {...g} strokeWidth="1.5" /><polygon points="75,64 66,65 71,72" fill={gold} /><path d="M28 100l-5-1M28 100l1-5M32 97l-5-1M32 97l1-5" {...g} strokeWidth="1" />{spark(32, 56, 3)}{spark(68, 54, 2.4)}{spark(76, 90, 2)}
        </g>
      );
    case "rings":
      return (
        <g>
          <circle cx="40" cy="84" r="16" {...g} strokeWidth="3.4" />
          <circle cx="60" cy="84" r="16" {...g} strokeWidth="3.4" />
          <path d="M50 70.5a16 16 0 0 1 0 27" {...g} stroke={BG} strokeWidth="6.5" opacity="0" />
          <path d="M45.6 69.6A16 16 0 0 1 50 72" {...g} strokeWidth="3.4" />
          <path d="M44 56l6-7 6 7-6 7z" fill={CREAM} />
          {spark(26, 58, 2.4)}{spark(76, 58, 2.4)}
        </g>
      );
    default: // month: five phases of the moon
      return (
        <g>
          {[27, 38.5, 50, 61.5, 73].map((x, i) => (
            <g key={x} transform={`translate(0 ${[90, 82, 78, 82, 90][i]})`}>
              <circle cx={x} cy="0" r="5" fill="none" stroke={gold} strokeWidth="1.3" />
              {i === 1 && <path d={`M${x} -5a5 5 0 0 1 0 10a2.6 5 0 0 0 0 -10z`} fill={gold} />}
              {i === 2 && <path d={`M${x} -5a5 5 0 0 1 0 10z`} fill={gold} />}
              {i === 3 && <g><circle cx={x} cy="0" r="5" fill={gold} /><ellipse cx={x - 3.2} cy="0" rx="2" ry="4.4" fill={BG} /></g>}
              {i === 4 && <circle cx={x} cy="0" r="5" fill={gold} />}
            </g>
          ))}
          <path d="M26 108h48" {...g} strokeWidth="1" opacity=".6" />
          {spark(50, 58, 4)}{spark(32, 64, 2.2)}{spark(68, 64, 2.2)}
        </g>
      );
  }
}


function CardSvg({ icon, numeral, className }) {
  const gold = "url(#lc-gold)";
  const ticks = Array.from({ length: 24 }, (_, i) => {
    const a = (i * Math.PI) / 12, long = i % 2 === 0, r1 = 34.5, r2 = long ? 37.3 : 36;
    return <line key={i} x1={50 + r1 * Math.cos(a)} y1={82 + r1 * Math.sin(a)} x2={50 + r2 * Math.cos(a)} y2={82 + r2 * Math.sin(a)} stroke={gold} strokeWidth={long ? 1 : 0.6} />;
  });
  const diamond = (x, y, k) => <path key={k} d={`M${x} ${y - 2.6}L${x + 2.2} ${y}L${x} ${y + 2.6}L${x - 2.2} ${y}Z`} fill={gold} />;
  return (
    <svg viewBox="0 0 100 160" className={className} aria-hidden="true">
      <defs>
        <linearGradient id="lc-bg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#4a2290" /><stop offset=".5" stopColor="#25114f" /><stop offset="1" stopColor="#0b0519" /></linearGradient>
        <linearGradient id="lc-gold" gradientUnits="userSpaceOnUse" x1="20" y1="40" x2="80" y2="125"><stop offset="0" stopColor="#f8e19a" /><stop offset=".5" stopColor="#d4a64a" /><stop offset="1" stopColor="#a47a26" /></linearGradient>
        <radialGradient id="lc-glow" cx="50%" cy="50%" r="50%"><stop offset="0" stopColor="#9a62e8" stopOpacity=".75" /><stop offset=".65" stopColor="#5a2fa0" stopOpacity=".28" /><stop offset="1" stopColor="#5a2fa0" stopOpacity="0" /></radialGradient>
        <linearGradient id="lc-sheen" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#fff" stopOpacity="0" /><stop offset=".45" stopColor="#fff" stopOpacity=".13" /><stop offset=".55" stopColor="#ffe9b0" stopOpacity=".1" /><stop offset="1" stopColor="#fff" stopOpacity="0" /></linearGradient>
      </defs>
      <rect x="2" y="2" width="96" height="156" rx="8" fill="url(#lc-bg)" stroke={CREAM} strokeWidth="2.4" />
      <rect x="8" y="8" width="84" height="144" rx="4" fill="none" stroke={gold} strokeWidth="1.4" />
      <rect x="11.5" y="11.5" width="77" height="137" rx="2" fill="none" stroke={gold} strokeWidth=".5" opacity=".7" />
      {diamond(50, 8, "t")}{diamond(50, 152, "b")}{diamond(8, 80, "l")}{diamond(92, 80, "r")}
      {[[0, 0, 1, 1], [100, 0, -1, 1], [0, 160, 1, -1], [100, 160, -1, -1]].map(([x, y, sx, sy]) => (
        <g key={`${x}${y}`} transform={`translate(${x} ${y}) scale(${sx} ${sy})`}>
          <path d="M13 28C13 19 19 13 28 13" fill="none" stroke={gold} strokeWidth="1.5" strokeLinecap="round" />
          <path d="M16.5 25C16.5 20.5 20.5 16.5 25 16.5" fill="none" stroke={gold} strokeWidth=".8" strokeLinecap="round" opacity=".8" />
          <circle cx="17.5" cy="17.5" r="2" fill={gold} />
          <path d="M21 17.5q3-3 6 0q-3 3-6 0zM17.5 21q-3 3 0 6q3-3 0-6z" fill={gold} />
        </g>
      ))}
      <path d="M20 44L14 70M80 40L86 72M17 100L28 126M84 104L72 124M20 44L28 52" stroke={CREAM} strokeWidth=".4" opacity=".28" fill="none" />
      {stars.map(([x, y], i) => <circle key={i} cx={x} cy={y} r={i % 3 ? 0.8 : 1.2} fill={CREAM} opacity=".75" />)}
      <rect x="31" y="14.5" width="38" height="15" rx="7.5" fill={BG} stroke={gold} strokeWidth="1.2" />
            <text x="50" y="25.3" textAnchor="middle" fontFamily="Cinzel, Georgia, serif" fontSize="8.5" fontWeight="700" fill={gold}>{numeral}</text>
      <circle cx="50" cy="82" r="38" fill="url(#lc-glow)" />
      <circle cx="50" cy="82" r="34" fill="none" stroke={gold} strokeWidth="1.2" />
      <circle cx="50" cy="82" r="31" fill="none" stroke={gold} strokeWidth=".7" strokeDasharray="1 3" strokeLinecap="round" />
      {ticks}
      {[[50, 48], [50, 116], [16, 82], [84, 82]].map(([x, y]) => <g key={`${x}${y}`}><circle cx={x} cy={y} r="2.3" fill={BG} stroke={gold} strokeWidth="1" /><circle cx={x} cy={y} r=".9" fill={CREAM} /></g>)}
      <Icon name={icon} />
      <path d="M22 137H42M58 137H78" stroke={gold} strokeWidth="1.2" strokeLinecap="round" />
      {spark(50, 137, 3.6)}
      <rect x="2" y="2" width="96" height="156" rx="8" fill="url(#lc-sheen)" pointerEvents="none" />
    </svg>
  );
}

// 3D tilt + holographic shine that follow the pointer (mouse and pen only; off for reduced motion)
export function TiltCard({ children, className = "" }) {
  const ref = useRef(null);
  const set = (o) => Object.entries(o).forEach(([k, v]) => ref.current?.style.setProperty(k, v));
  const move = (e) => {
    if (e.pointerType === "touch" || !ref.current) return;
    const r = ref.current.getBoundingClientRect();
    const px = (e.clientX - r.left) / r.width, py = (e.clientY - r.top) / r.height;
    set({ "--rx": `${((0.5 - py) * 16).toFixed(2)}deg`, "--ry": `${((px - 0.5) * 20).toFixed(2)}deg`, "--mx": `${(px * 100).toFixed(1)}%`, "--my": `${(py * 100).toFixed(1)}%`, "--o": "1" });
  };
  const leave = () => set({ "--rx": "0deg", "--ry": "0deg", "--o": "0" });
  return (
    <div ref={ref} className={`tilt-scene ${className}`} onPointerMove={move} onPointerLeave={leave}>
      <div className="tilt">{children}<span className="tilt-shine" aria-hidden="true" /></div>
    </div>
  );
}

// `dark` is accepted so older code keeps working. Set tilt={false} for a static card.
export function LineCard({ icon, numeral, className = "w-24", tilt = true }) {
  const svg = <CardSvg icon={icon} numeral={numeral} className="block w-full drop-shadow-[0_8px_16px_rgba(0,0,0,.6)]" />;
  return tilt ? <TiltCard className={className}>{svg}</TiltCard> : <div className={className}>{svg}</div>;
}

export const ART = { day: ["sun", "XIX"], yesno: ["scales", "XI"], choice: ["fork", "VII"], love: ["heart", "VI"], relationship: ["rings", "II"], question: ["moon", "XVIII"], month: ["phases", "IX"] };

export function Divider() {
  return (
    <div className="mx-auto flex max-w-xl items-center gap-4" aria-hidden="true">
      <span className="h-px flex-1 bg-parchment/70" /><span className="text-3xl text-gold">✦</span><span className="h-px flex-1 bg-parchment/70" />
    </div>
  );
}
