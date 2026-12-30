import { useState } from "react";
import { Link } from "react-router-dom";
import { PRICING } from "../config.js";
import { usePageMeta } from "../lib/meta.js";
import { DemoNote } from "./Credits.jsx";
import { FoilCard, Title } from "../components/Section.jsx";
import CreditRequestModal from "../components/CreditRequestModal.jsx";

const readings = (p) => Math.floor(p.credits / 3);
const perCredit = (p) =>
  `${p.price.match(/^\D+/)?.[0] ?? ""}${(parseFloat(p.price.replace(/[^\d.]/g, "")) / p.credits).toFixed(2)}`;

export default function CreditPacks({ credits, isAdmin }) {
  usePageMeta("Credit packs", "One-off credit packs that never expire.");
  const [modalPack, setModalPack] = useState(null);

  return (
    <>
    <main className="container-page py-14 text-center">
      <section aria-labelledby="packs-title">
        <Link to="/purchases" className="text-xl text-gold underline-offset-4 hover:underline">← Back to credits</Link>
        <h1 id="packs-title" className="mt-6 font-title text-4xl sm:text-5xl">Credit packs</h1>
        <p className="mt-3 text-gold/70" aria-hidden="true">✦ ☾ ✦</p>
        <p className="mt-6 text-xl">
          One-off packs with no time limit. Balance: <strong className="text-gold">{isAdmin ? "∞" : credits}</strong> credits.
        </p>
        <DemoNote />
        <ul className="mt-12 grid gap-x-6 gap-y-10 sm:grid-cols-3">
          {PRICING.packs.map((p) => (
            <li key={p.credits} className="relative pt-3">
              {p.pick && (
                <span className="absolute left-1/2 top-0 z-10 -translate-x-1/2 rounded-full bg-gold px-5 py-0.5 font-display text-base text-night shadow-[0_0_18px_rgba(212,166,74,.6)]">
                  Popular
                </span>
              )}
              <FoilCard className={`h-full ${p.pick ? "shadow-[0_0_34px_rgba(212,166,74,.3)]" : ""}`} corners={p.pick} inner="px-5 pb-7 pt-9">
                <span className="mx-auto grid h-24 w-24 place-items-center rounded-full border-2 border-gold bg-night/60 font-title text-4xl text-gold shadow-[0_0_30px_rgba(212,166,74,.4)]">
                  {p.credits}
                </span>
                <p className="mt-2 text-xl text-parchment/80">credits</p>
                <p className="mt-4 font-display text-2xl">{p.price}</p>
                <p className="mt-2 text-xl text-parchment/90">about {readings(p)} readings</p>
                <p className="text-lg text-parchment/70">{perCredit(p)} per credit</p>
                <button
                  onClick={() => setModalPack(`${p.credits} credits (${p.price})`)}
                  className="mt-6 rounded-full bg-parchment px-7 py-2.5 font-display text-lg text-night transition hover:bg-gold"
                >
                  Request to buy
                </button>
              </FoilCard>
            </li>
          ))}
        </ul>
      </section>

      <section aria-labelledby="inc-title" className="mt-14">
        <Title id="inc-title">Every pack includes</Title>
        <ul className="mt-8 grid gap-6 md:grid-cols-3">
          {[
            ["✦", "No expiry", "Use your credits whenever you like. They do not run out."],
            ["☾", "Any reading", "Spend them on any of the seven readings, from love to the month ahead."],
            ["∞", "No subscription", "Buy once. Nothing renews and nothing is charged again."],
          ].map(([i, h, t]) => (
            <li key={h}>
              <FoilCard className="h-full" inner="px-6 pb-7 pt-7">
                <span aria-hidden="true" className="mx-auto grid h-12 w-12 place-items-center rounded-full border border-gold/70 bg-night/50 text-2xl text-gold shadow-[0_0_22px_rgba(154,98,232,.55)]">
                  {i}
                </span>
                <h3 className="mt-4 font-display text-xl text-gold">{h}</h3>
                <p className="mt-2 text-xl leading-snug text-parchment/90">{t}</p>
              </FoilCard>
            </li>
          ))}
        </ul>
        <p className="mt-8 text-xl">
          Not sure which pack? See <Link to="/purchases" className="text-gold underline underline-offset-4">what each reading costs</Link>.
        </p>
      </section>
    </main>
    {modalPack && <CreditRequestModal pack={modalPack} onClose={() => setModalPack(null)} />}
    </>
  );
}