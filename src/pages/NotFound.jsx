import { Link } from "react-router-dom";
import TarotCard from "../components/TarotCard.jsx";
import { Astrolabe } from "../components/Magic.jsx";
import { CARDS } from "../data/cards.js";
import { SPREADS } from "../lib/deck.js";
import { usePageMeta } from "../lib/meta.js";

export default function NotFound() {
  usePageMeta("Page not found");
  return (
    <main className="container-page py-16 text-center">
      <section aria-labelledby="nf-title">
        <p className="font-title text-6xl text-gold">404</p>
        <div className="relative mx-auto mt-6 w-72 max-w-full py-6" aria-hidden="true">
          <Astrolabe className="pointer-events-none absolute left-1/2 top-1/2 h-72 w-72 max-w-none -translate-x-1/2 -translate-y-1/2 opacity-40" />
          <div className="float-card relative mx-auto w-32"><TarotCard card={CARDS[0]} faceUp className="w-32" /></div>
        </div>
        <h1 id="nf-title" className="mt-6 font-display text-3xl">This card is not in the deck</h1>
        <p className="mx-auto mt-3 max-w-xl text-xl leading-relaxed text-parchment/90">Like The Fool, this page has wandered off the path. The address may be wrong, or the page may have moved. Every journey begins somewhere, so start again below.</p>
        <Link to="/" className="mt-8 inline-block rounded-full bg-parchment px-8 py-3 font-display text-lg text-night shadow-[0_0_28px_rgba(246,234,210,.25)] transition hover:bg-gold">Back to the home page</Link>
      </section>

      <section aria-labelledby="nf-readings" className="mt-16">
        <h2 id="nf-readings" className="font-display text-2xl text-gold">Or draw a card</h2>
        <ul className="mt-6 flex flex-wrap justify-center gap-3">
          {SPREADS.map((s) => (
            <li key={s.id}><Link to={`/spread_types/${s.id}`} className="block rounded-full border border-gold/50 px-5 py-2 font-display text-lg text-gold transition hover:border-gold hover:bg-gold/10">{s.title}</Link></li>
          ))}
        </ul>
      </section>
    </main>
  );
}
