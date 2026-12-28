import { POSITION_NOTES, READING_INFO } from "../data/guide.js";
import { FoilCard, Lead, Title } from "./Section.jsx";

// "About this reading": what it covers, what each card position means (as card slots), and tips
export default function ReadingGuide({ spread }) {
  const info = READING_INFO[spread.id];
  const n = spread.positions.length;
  return (
    <section aria-labelledby="guide" className="container-page py-20">
      <Title id="guide">About the {spread.title}</Title>
      <Lead>{info.about}</Lead>
      <ul className="mt-6 flex flex-wrap justify-center gap-3" aria-label="At a glance">
        {[`${n} card${n > 1 ? "s" : ""}`, spread.cost ? `${spread.cost} credits` : "Free", `About ${info.time}`].map((t) => (
          <li key={t} className="rounded-full border border-gold/60 bg-gradient-to-b from-[#2d1660] to-[#160b33] px-5 py-1.5 font-display text-lg text-gold shadow-[0_0_18px_rgba(154,98,232,.35)]">{t}</li>
        ))}
      </ul>

      <h3 className="mt-14 text-center font-display text-2xl text-gold">Your spread, card by card</h3>
      <ol className="mt-6 grid gap-4 md:grid-cols-2 xl:grid-cols-3">
        {spread.positions.map((p, i) => (
          <li key={p}>
            <FoilCard className="h-full" inner="p-5">
              <div className="flex gap-4 text-left">
                <span className="relative block h-[4.5rem] w-[2.6rem] shrink-0" aria-hidden="true">
                  <img src={`${import.meta.env.BASE_URL}card-back.svg`} alt="" className="h-full w-full rounded-[4px] ring-1 ring-gold/70 shadow-[0_4px_10px_rgba(0,0,0,.6)]" />
                  <span className="absolute inset-0 grid place-items-center"><span className="grid h-7 w-7 place-items-center rounded-full border border-gold bg-night/85 font-title text-base text-gold">{i + 1}</span></span>
                </span>
                <div className="min-w-0">
                  <h4 className="font-display text-xl text-gold">{p}</h4>
                  <p className="mt-1 text-xl leading-snug text-parchment/90">{POSITION_NOTES[p]}</p>
                </div>
              </div>
            </FoilCard>
          </li>
        ))}
      </ol>

      <h3 className="mt-14 text-center font-display text-2xl text-gold">Tips for a clearer reading</h3>
      <ul className="mt-6 grid gap-4 md:grid-cols-3">
        {info.tips.map((t) => (
          <li key={t}>
            <FoilCard className="h-full" corners inner="px-6 pb-7 pt-8 text-center">
              <span aria-hidden="true" className="mx-auto grid h-12 w-12 place-items-center rounded-full border border-gold/70 bg-night/50 text-2xl text-gold shadow-[0_0_22px_rgba(154,98,232,.55)]">✦</span>
              <p className="mt-4 text-xl leading-snug text-parchment/95">{t}</p>
            </FoilCard>
          </li>
        ))}
      </ul>
    </section>
  );
}
