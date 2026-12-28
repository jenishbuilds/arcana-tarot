// Tarot-style loading animation: a spinning card, a pulsing glow and twinkling stars
const stars = [[8, 20], [82, 30], [50, 2], [15, 75], [75, 80], [40, 92]];

export default function TarotLoader({ text = "The cards are speaking…" }) {
  return (
    <div role="status" aria-live="polite" className="flex flex-col items-center gap-5 py-6">
      <div className="relative h-44 w-44">
        <span className="loader-glow absolute inset-0 rounded-full" />
        {stars.map(([x, y], i) => (
          <span key={i} className="twinkle absolute text-gold" aria-hidden="true" style={{ left: `${x}%`, top: `${y}%`, animationDelay: `${i * 0.35}s` }}>✦</span>
        ))}
        <div className="absolute inset-0 flex items-center justify-center [perspective:800px]">
          <div className="card-spin relative aspect-[300/527] w-24 [transform-style:preserve-3d]">
            <img src={`${import.meta.env.BASE_URL}card-back.svg`} alt="" className="absolute inset-0 h-full w-full rounded-[6%/3.5%] [backface-visibility:hidden]" />
            <img src={`${import.meta.env.BASE_URL}card-back.svg`} alt="" className="absolute inset-0 h-full w-full rounded-[6%/3.5%] [backface-visibility:hidden] [transform:rotateY(180deg)]" />
          </div>
        </div>
      </div>
      <p className="font-display text-xl italic text-[#b98cff]">{text}</p>
    </div>
  );
}
