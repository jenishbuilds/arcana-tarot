// faceUp flips the card in 3D to show the real Rider-Waite-Smith artwork.
// `reversed` shows the face upside down, as in a physical reading.
export default function TarotCard({ card, reversed = false, faceUp = false, className = "w-24 sm:w-28", shadow = true }) {
  const face = "absolute inset-0 overflow-hidden rounded-[6%/3.5%] [backface-visibility:hidden]";
  return (
    <div className={`${className} aspect-[300/527] [perspective:1000px]`}>
      <div className={`relative h-full w-full transition-transform duration-[900ms] ease-out motion-reduce:duration-0 [transform-style:preserve-3d] ${faceUp ? "[transform:rotateY(180deg)]" : ""}`}>
        <div className={`${face} ${shadow ? "shadow-[0_8px_20px_rgba(0,0,0,.7)]" : ""}`}>
          <img src={`${import.meta.env.BASE_URL}card-back.svg`} alt="" draggable="false" className="h-full w-full" />
        </div>
        <div className={`${face} [transform:rotateY(180deg)] shadow-[0_0_28px_rgba(212,166,74,.45)]`}>
          {card && (
            <img src={card.image} alt={`${card.name}${reversed ? " (reversed)" : ""}`} draggable="false"
              className={`h-full w-full object-cover ${reversed ? "rotate-180" : ""}`} />
          )}
        </div>
      </div>
    </div>
  );
}
