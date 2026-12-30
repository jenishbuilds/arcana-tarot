import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { Astrolabe } from "../components/Magic.jsx";
import { ART, LineCard, TiltCard } from "../components/LineArt.jsx";
import TarotCard from "../components/TarotCard.jsx";
import { Accordion, CountUp, ElementGlyph, FoilCard, Lead, Medallion, Title } from "../components/Section.jsx";
import { SPREADS } from "../lib/deck.js";
import { CARDS } from "../data/cards.js";
import { FAQ } from "../data/faq.js";
import { DECK, FEATURES, STEPS, TAROT_IS, TAROT_ISNT } from "../data/guide.js";
import { usePageMeta } from "../lib/meta.js";

const heroCards = [CARDS[8], CARDS[2], CARDS[19]]; // High Priestess, Magician, Star
const STATS = [[78, "cards in the deck"], [7, "ways to read"], [2, "always free"], [0, "accounts needed"]];
const NUMERALS = ["I", "II", "III"];
const TICKS = Array.from({ length: 48 }, (_, i) => { const a = (i * Math.PI) / 24, l = i % 4 === 0 ? 8 : 4; return [Math.cos(a) * 52, Math.sin(a) * 52, Math.cos(a) * (52 - l), Math.sin(a) * (52 - l)]; });
const btn = "inline-block rounded-full bg-parchment px-8 py-3 font-display text-lg text-night shadow-[0_0_28px_rgba(246,234,210,.25)] transition hover:bg-gold";

// A turning gold dial with a number counting up inside it
function Medal({ n, label }) {
  return (
    <li className="text-center">
      <div className="relative mx-auto h-32 w-32 sm:h-36 sm:w-36">
        <svg viewBox="-60 -60 120 120" className="absolute inset-0 h-full w-full" aria-hidden="true">
          <circle r="56" fill="rgba(107,63,160,.32)" />
          <g className="spin-cw" stroke="#d4a64a" strokeWidth="1.4">{TICKS.map(([a, b, c, d], i) => <line key={i} x1={a} y1={b} x2={c} y2={d} />)}</g>
          <circle r="56" fill="none" stroke="#d4a64a" strokeWidth="2" /><circle r="38" fill="none" stroke="#d4a64a" strokeOpacity=".45" strokeWidth="1" />
        </svg>
        <CountUp to={n} className="absolute inset-0 grid place-items-center font-title text-4xl text-gold sm:text-5xl" />
      </div>
      <p className="mt-3 font-display text-lg leading-tight">{label}</p>
    </li>
  );
}

export default function Home() {
  const [flipped, setFlipped] = useState(0);
  useEffect(() => { const t = [0, 1, 2].map((i) => setTimeout(() => setFlipped(i + 1), 700 + i * 380)); return () => t.forEach(clearTimeout); }, []);
  usePageMeta("Tarot Readings", "Shuffle a real deck, choose your own cards and read what they say. Card of the day, Yes/No, love, relationship and more.");
  return (
    <main>
      <section className="container-page grid items-center gap-12 pt-32 pb-20 md:grid-cols-2">
        <div className="relative flex justify-center py-10" aria-hidden="true">
          <Astrolabe className="pointer-events-none absolute left-1/2 top-1/2 h-[20rem] w-[20rem]  md:h-[26rem] md:w-[26rem] max-w-none -translate-x-1/2 -translate-y-1/2 opacity-45" />
          {heroCards.map((c, i) => (
            <div key={c.name} style={{ transform: `rotate(${(i - 1) * 12}deg) translateY(${i === 1 ? -18 : 6}px)` }} className="float-wrap relative -mx-4 sm:-mx-3">
              <div className="float-card"><TarotCard card={c} faceUp={flipped > i} className="w-25 sm:w-40" /></div>
            </div>
          ))}
        </div>
        <div>
          <h1 className="font-title text-4xl leading-tight text-gold sm:text-6xl">Ask. Draw. Be read.</h1>
          <p className="mt-6 max-w-md text-2xl leading-snug">Shuffle a real deck, choose the cards that call to you, and receive a reading written for your question.</p>
          <Link to="/#readings" className={`${btn} mt-8`}>Choose a reading</Link>
        </div>
      </section>

      <section aria-label="At a glance" className="container-page py-10">
        <ul className="grid grid-cols-2 gap-x-4 gap-y-10 md:grid-cols-4">{STATS.map(([n, l]) => <Medal key={l} n={n} label={l} />)}</ul>
      </section>

      <section id="readings" className="container-page scroll-mt-6 py-24">
        <Title>Choose your reading</Title>
        <ul className="mt-10 flex flex-wrap justify-center gap-6">
          {SPREADS.map((s) => (
            <li key={s.id} className="w-full sm:w-[calc(50%-.75rem)] lg:w-[calc(33.333%-1rem)] xl:w-[calc(25%-1.125rem)]">
              <Link to={`/spread_types/${s.id}`}
                className="group block h-full rounded-md border border-gold/40 bg-violet/60 p-6 text-center outline outline-1 outline-gold/20 outline-offset-4 transition hover:border-gold hover:bg-violet hover:shadow-[0_0_30px_rgba(212,166,74,.25)]">
                <LineCard icon={ART[s.id][0]} numeral={ART[s.id][1]} className="mx-auto w-24" />
                <span className="mt-4 block font-display text-xl text-gold">{s.title}</span>
                <span className="mt-1 block text-lg text-parchment/85">{s.blurb}</span>
                <span className="mt-3 block text-base text-parchment/70">{s.positions.length} card{s.positions.length > 1 ? "s" : ""} · {s.cost ? `${s.cost} credits` : "free"}</span>
              </Link>
            </li>
          ))}
        </ul>
      </section>

      {/* How it works: three medallions on one gold path */}
      <section id="how" aria-labelledby="how-title" className="container-page scroll-mt-6 py-24">
        <Title id="how-title">How it works</Title>
        <Lead>Three calm steps, about two minutes, and nothing to sign up for.</Lead>
        <ol className="relative mt-14 grid gap-12 md:grid-cols-3 md:gap-8">
          {STEPS.map(([name, text], i) => (
            <li key={name} className="relative">
              <Medallion className="relative z-10 mx-auto bg-night shadow-[0_0_26px_rgba(212,166,74,.5)]">{i + 1}</Medallion>
              <FoilCard className="-mt-7 h-full" inner="px-6 pb-8 pt-12 text-center" corners>
                <span aria-hidden="true" className="pointer-events-none absolute -bottom-6 right-0 font-title text-8xl text-gold/10">{NUMERALS[i]}</span>
                <h3 className="font-display text-2xl text-gold">{name}</h3>
                <p className="mt-2 text-xl leading-snug text-parchment/90">{text}</p>
              </FoilCard>
            </li>
          ))}
        </ol>
      </section>

      <section aria-labelledby="why-title" className="container-page py-24">
        <Title id="why-title">Why Arcana</Title>
        <ul className="mt-10 grid gap-6 sm:grid-cols-2 xl:grid-cols-4">
          {FEATURES.map(([icon, name, text]) => (
            <li key={name}>
              <FoilCard className="h-full text-center" corners inner="p-7">
                <div className="flex flex-col gap-4 sm:flex-row sm:gap-5 xl:flex-col xl:gap-4 items-center">
                  <Medallion className="h-16 w-16 text-3xl shadow-[0_0_24px_rgba(154,98,232,.55)]">{icon}</Medallion>
                  <div className="min-w-0">
                    <h3 className="font-display text-xl text-gold">{name}</h3>
                    <p className="mt-1 text-xl leading-snug text-parchment/90">{text}</p>
                  </div>
                </div>
              </FoilCard>
            </li>
          ))}
        </ul>
      </section>

      {/* Meet the deck: tilting cards with their element symbols */}
      <section id="deck" aria-labelledby="deck-title" className="container-page scroll-mt-6 py-24">
        <Title id="deck-title">Meet the deck</Title>
        <Lead>Tarot has 78 cards. The 22 Major Arcana speak of life's big themes, and the 56 Minor Arcana, in four suits, speak of everyday matters.</Lead>
        <ul className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5">
          {DECK.map((d) => (
            <li key={d.name}>
              <FoilCard className="h-full" inner="px-3 pb-6 pt-6 text-center sm:px-4">
                <TiltCard className="mx-auto w-28 sm:w-32">
                  <img
                    src={d.img}
                    alt={`${d.name}: sample card`}
                    loading="lazy"
                    className="block aspect-[300/527] w-full rounded-[6%/3.5%] object-cover ring-1 ring-gold/70 shadow-[0_8px_20px_rgba(0,0,0,.6)]"
                  />
                </TiltCard>
                <h3 className="mt-4 font-display text-xl text-gold">{d.name}</h3>
                <p className="mt-1 flex items-center justify-center gap-2 font-display text-base text-parchment/85">
                  <ElementGlyph kind={d.el} className="h-5 w-5 text-gold" />
                  {d.tag}
                </p>
                <p className="mt-2 text-xl leading-snug text-parchment/90">{d.text}</p>
              </FoilCard>
            </li>
          ))}
        </ul>
      </section>

      {/* Tarot is / is not: light and shadow */}
      <section aria-labelledby="is-title" className="container-page py-24">
        <Title id="is-title">What tarot is, and is not</Title>
        <div className="mt-10 grid gap-6 md:grid-cols-2">
          {[["Tarot is…", "✓", TAROT_IS, "gold"], ["Tarot is not…", "✕", TAROT_ISNT, "crimson"]].map(([head, mark, items, tint]) => (
            <FoilCard key={head} tint={tint} inner="p-6 sm:p-7" className="h-full">
              <div className="flex items-center gap-4">
                <span aria-hidden="true" className={`grid h-12 w-12 place-items-center rounded-full border-2 text-2xl ${tint === "gold" ? "border-gold text-gold shadow-[0_0_20px_rgba(212,166,74,.45)]" : "border-crimson text-crimson shadow-[0_0_20px_rgba(192,54,76,.45)] brightness-125"}`}>{mark}</span>
                <h3 className="font-display text-2xl text-parchment">{head}</h3>
              </div>
              <ul className="mt-5 space-y-3">
                {items.map((t) => <li key={t} className="rounded-lg bg-night/50 px-4 py-3 text-xl leading-snug">{t}</li>)}
              </ul>
            </FoilCard>
          ))}
        </div>
      </section>

      <section id="faq" aria-labelledby="faq-title" className="container-page scroll-mt-6 py-24">
        <Title id="faq-title">Questions, answered</Title>
        <div className="mt-10"><Accordion items={FAQ} /></div>
        <p className="mt-8 text-center text-xl">Still curious? <Link to="/contact" className="text-gold underline underline-offset-4">Get in touch</Link>.</p>
      </section>

      {/* Closing call to action, with the wheel turning behind it */}
      <section aria-labelledby="cta-title" className="container-page py-24 pb-36">
        <FoilCard corners inner="px-6 py-14 text-center sm:px-12">
          <Astrolabe className="pointer-events-none absolute left-1/2 top-1/2 h-[20rem] w-[20rem] md:h-[30rem] md:w-[30rem] max-w-none -translate-x-1/2 -translate-y-1/2 opacity-25" />
          <div className="relative">
            <h2 id="cta-title" className="font-title text-3xl sm:text-4xl">Ready to draw your card?</h2>
            <p className="mx-auto mt-4 max-w-xl text-xl leading-relaxed text-parchment/90">Your free card of the day is one click away. No account, no cost, and it takes less than a minute.</p>
            <Link to="/spread_types/day" className={`${btn} pulse-glow mt-8`}>Draw my card of the day</Link>
          </div>
        </FoilCard>
      </section>
    </main>
  );
}
