import { useEffect, useState } from "react";

export default function TarotCard({ card, reversed = false, faceUp = false, className = "w-24 sm:w-28", shadow = true }) {
  const [ready, setReady] = useState(false);

  // Start loading the face image immediately when the card is assigned,
  // even before it is flipped — removes the blank flip on mobile.
  useEffect(() => {
    if (!card?.image) { setReady(false); return; }
    let alive = true;
    const img = new Image();
    img.decoding = "async";
    img.src = card.image;
    const done = () => { if (alive) setReady(true); };
    if (img.complete) done();
    else img.addEventListener("load", done, { once: true });
    return () => { alive = false; img.removeEventListener("load", done); };
  }, [card?.image]);

  const face = "absolute inset-0 overflow-hidden rounded-[6%/3.5%] [backface-visibility:hidden]";
  const flipped = faceUp && ready; // don't flip until the face image is decoded

  return (
    <div className={`${className} aspect-[300/527] [perspective:1000px]`}>
      <div className={`relative h-full w-full transition-transform duration-[700ms] ease-out motion-reduce:duration-0 [transform-style:preserve-3d] ${flipped ? "[transform:rotateY(180deg)]" : ""}`}>
        {/* Back */}
        <div className={`${face} ${shadow ? "shadow-[0_8px_20px_rgba(0,0,0,.7)]" : ""}`}>
          <img src={`${import.meta.env.BASE_URL}card-back.svg`} alt="" draggable="false" className="h-full w-full" />
        </div>

        {/* Face */}
        <div className={`${face} [transform:rotateY(180deg)] shadow-[0_0_28px_rgba(212,166,74,.45)] bg-[#12082a]`}>
          {card && (
            <img
              src={card.image}
              alt={`${card.name}${reversed ? " (reversed)" : ""}`}
              draggable="false"
              onLoad={() => setReady(true)}
              className={`h-full w-full object-cover ${reversed ? "rotate-180" : ""} ${ready ? "opacity-100" : "opacity-0"} transition-opacity duration-200`}
            />
          )}
        </div>
      </div>
    </div>
  );
}