import { useState } from "react";
import { Link } from "react-router-dom";
import { PRICING } from "../config.js";
import { SPREADS } from "../lib/deck.js";
import { CREDIT_FAQ } from "../data/guide.js";
import { usePageMeta } from "../lib/meta.js";
import { redeemCode } from "../lib/credits.js";
import { Divider } from "../components/LineArt.jsx";
import { Accordion, FoilCard, Medallion, Title } from "../components/Section.jsx";
import CreditRequestModal from "../components/CreditRequestModal.jsx";

const btn = "inline-block rounded-full bg-parchment px-8 py-3 font-display text-lg text-night shadow-[0_0_28px_rgba(246,234,210,.25)] transition hover:bg-gold";

export function DemoNote() {
  return (
    <p role="note" className="mx-auto mt-6 max-w-2xl rounded-xl border border-gold/40 bg-violet/60 px-5 py-4 text-lg leading-snug">
      Credits are free to try. Need more? Send a credit request — we'll reply with payment instructions and a redeem code.
    </p>
  );
}

function MiniStack({ n }) {
  const k = Math.min(n, 3);
  return (
    <span className="relative block h-14 w-14 shrink-0" aria-hidden="true">
      {Array.from({ length: k }, (_, i) => (
        <img key={i} src={`${import.meta.env.BASE_URL}card-back.svg`} alt=""
          className="absolute h-12 w-7 rounded-[3px] ring-1 ring-gold/60 shadow-md"
          style={{ left: 6 + i * 7, top: i * 2 }} />
      ))}
      <span className="absolute -bottom-0.5 -right-0.5 grid h-6 min-w-6 place-items-center rounded-full bg-gold px-1 font-display text-sm text-night">{n}</span>
    </span>
  );
}

export default function Credits({ credits, isAdmin, onAdd }) {
  usePageMeta("Credits", "Your credit balance, redeem a code and request more credits.");
  const { plan } = PRICING;
  const [modalPack, setModalPack] = useState(null);
  const [code, setCode] = useState("");
  const [msg, setMsg] = useState({ ok: false, text: "" });

  const submitCode = (e) => {
    e.preventDefault();
    const res = redeemCode(code);
    if (!res.ok) return setMsg({ ok: false, text: res.error });
    onAdd(res.credits);
    setCode("");
    setMsg({ ok: true, text: `Redeemed ${res.credits} credits!` });
  };

  return (
    <>
    <main className="container-page py-14 text-center">
      <section aria-labelledby="credits-title">
        <h1 id="credits-title" className="font-title text-4xl sm:text-5xl">Credits</h1>
        <p className="mt-3 text-gold/70" aria-hidden="true">✦ ☾ ✦</p>

        <FoilCard className="mx-auto mt-8 max-w-sm" corners inner="px-6 py-8">
          <p className="font-display text-base uppercase tracking-[.16em] text-gold/90">Your balance</p>
          <span className="mx-auto mt-3 grid h-28 w-28 place-items-center rounded-full border-2 border-gold bg-night/60 font-title text-5xl text-gold shadow-[0_0_34px_rgba(212,166,74,.45)]">
            {isAdmin ? "∞" : credits}
          </span>
          <p className="mt-3 text-xl text-parchment/85">credits, kept on this device</p>
        </FoilCard>

        {/* Redeem code */}
        <form onSubmit={submitCode} className="mx-auto mt-8 flex max-w-md flex-col gap-3 sm:flex-row">
          <input
            value={code}
            onChange={(e) => setCode(e.target.value)}
            placeholder="Enter redeem code (e.g. ARCANA-25-XXXX)"
            className="flex-1 rounded-full border border-gold/40 bg-night/70 px-5 py-3 text-parchment placeholder:text-parchment/40"
          />
          <button type="submit" className="rounded-full bg-gold px-6 py-3 font-display text-night hover:bg-parchment">
            Redeem
          </button>
        </form>
        {msg.text && (
          <p role="status" className={`mt-3 text-lg ${msg.ok ? "text-gold" : "text-crimson"}`}>{msg.text}</p>
        )}

        <p className="mt-6 text-xl">Card of the day and Yes/No Reading are always free.</p>
        <DemoNote />
      </section>

      <section aria-labelledby="buy-title" className="mt-16">
        <Title id="buy-title">Purchase credits</Title>
        <div className="mt-10 grid gap-8 md:grid-cols-2">
          <div className="relative pt-3">
            <span className="absolute left-1/2 top-0 z-10 -translate-x-1/2 rounded-full bg-gold px-5 py-0.5 font-display text-base text-night shadow-[0_0_18px_rgba(212,166,74,.6)]">
              Best value
            </span>
            <FoilCard className="h-full" corners inner="px-7 pb-8 pt-9">
              <h3 className="font-display text-2xl text-gold">{plan.name}</h3>
              <p className="mt-1 text-xl text-parchment/85">The best price per reading, with no commitment.</p>
              <p className="mt-5 font-title text-4xl">
                {plan.price} <span className="font-body text-xl text-parchment/75">{plan.period}</span>
              </p>
              <p className="mt-2 text-xl text-parchment/90">{plan.credits} credits each month</p>
              <button className={`${btn} mt-6`} onClick={() => setModalPack(`${plan.credits} credits (${plan.price})`)}>
                Request monthly plan
              </button>
            </FoilCard>
          </div>
          <div className="pt-3">
            <FoilCard className="h-full" inner="px-7 pb-8 pt-9">
              <h3 className="font-display text-2xl text-gold">One-off credits</h3>
              <p className="mt-1 text-xl text-parchment/85">For occasional readings. Credits never expire.</p>
              <p className="mt-5 font-title text-4xl">
                <span className="font-body text-xl text-parchment/75">from</span> {PRICING.packs[0].price}
              </p>
              <p className="mt-2 text-xl text-parchment/90">Buy only what you need, with better value in bigger packs.</p>
              <Link to="/purchases/credits" className={`${btn} mt-6`}>See credit packs</Link>
            </FoilCard>
          </div>
        </div>
      </section>

      <section aria-labelledby="costs-title" className="mt-20">
        <Title id="costs-title">What each reading costs</Title>
        <ul className="mt-8 grid grid-cols-1 gap-4 text-left lg:grid-cols-2">
          {SPREADS.map((s) => (
            <li key={s.id} className="lg:last:col-span-2 lg:last:mx-auto lg:last:w-1/2">
              <FoilCard inner="p-0">
                <Link
                  to={`/spread_types/${s.id}`}
                  className="flex items-center gap-4 overflow-hidden px-4 py-4 transition hover:bg-white/5 sm:px-6"
                >
                  <MiniStack n={s.positions.length} />
                  <span className="min-w-0 flex-1">
                    <span className="block font-display text-xl leading-tight text-gold">{s.title}</span>
                    <span className="text-lg text-parchment/80">
                      {s.positions.length} card{s.positions.length > 1 ? "s" : ""}
                    </span>
                  </span>
                  {s.cost ? (
                    <span className="shrink-0 rounded-full bg-gold px-4 py-1 font-display text-lg text-night">
                      {s.cost} credits
                    </span>
                  ) : (
                    <span className="shrink-0 rounded-full border border-gold px-4 py-1 font-display text-lg text-gold">
                      Free
                    </span>
                  )}
                </Link>
              </FoilCard>
            </li>
          ))}
        </ul>
      </section>

      <section aria-labelledby="works-title" className="mt-20">
        <Title id="works-title">How credits work</Title>
        <ul className="mt-8 grid gap-6 md:grid-cols-3">
          {[
            ["Pay when you shuffle", "A reading costs credits only at the moment you press Shuffle the cards."],
            ["Free readings stay free", "Card of the day and Yes/No Reading never use credits."],
            ["Credits stay with you", "They do not expire, and you can spend them on any reading."],
          ].map(([h, t], i) => (
            <li key={h}>
              <FoilCard className="h-full" inner="px-6 pb-7 pt-8">
                <Medallion className="mx-auto shadow-[0_0_22px_rgba(154,98,232,.55)]">{i + 1}</Medallion>
                <h3 className="mt-4 font-display text-xl text-gold">{h}</h3>
                <p className="mt-2 text-xl leading-snug text-parchment/90">{t}</p>
              </FoilCard>
            </li>
          ))}
        </ul>
      </section>

      <section aria-labelledby="cfaq-title" className="mt-20">
        <Title id="cfaq-title">Credit questions</Title>
        <div className="mt-8"><Accordion items={CREDIT_FAQ} /></div>
      </section>

      <div className="mt-16"><Divider /></div>
    </main>
    {modalPack && <CreditRequestModal pack={modalPack} onClose={() => setModalPack(null)} />}
    </>
  );
}