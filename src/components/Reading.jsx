import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import TarotCard from "./TarotCard.jsx";
import TarotLoader from "./TarotLoader.jsx";
import { Astrolabe } from "./Magic.jsx";
import ReadingsRow from "./ReadingsRow.jsx";
import ReadingGuide from "./ReadingGuide.jsx";
import ReadingSummary from "./ReadingSummary.jsx";
import { Divider, LineCard } from "./LineArt.jsx";
import { shuffledDeck } from "../lib/deck.js";
import { interpret } from "../lib/interpret.js";
import { sfx } from "../lib/sound.js";
import { recentlyAsked, rememberQuestion } from "../lib/history.js";

const btn = "rounded-full bg-parchment px-8 py-3 font-display text-lg text-night shadow-[0_0_28px_rgba(246,234,210,.25)] transition hover:bg-gold disabled:cursor-not-allowed disabled:opacity-40";
const h2 = "font-display text-3xl text-[#b98cff] sm:text-4xl";
const hint = "text-xl italic text-[#b98cff]";
const field = "w-full rounded-md border border-gold/40 bg-night/70 p-3 text-parchment placeholder:text-parchment/40 read-only:opacity-70";
const STATUSES = ["Single", "In a relationship", "Married", "It's complicated"];

// Desktop: one overlapping row. Phones and tablets: several overlapping rows (no sideways scrolling).
// The cards start stacked where the shuffled deck was, then glide out into place.
function Fan({ cards, onPick, total, disabled }) {
  const ref = useRef(null);
  const [w, setW] = useState(0);
  const [go, setGo] = useState(false);           // false: stacked, true: spread out
  const [settled, setSettled] = useState(false); // after the opening, picks glide without delay
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const ro = new ResizeObserver(([e]) => setW(e.contentRect.width));
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  // Start the spread two frames after the stacked cards are painted, so the browser animates the move
  useEffect(() => {
    if (!w || go) return;
    let id2;
    const id1 = requestAnimationFrame(() => { id2 = requestAnimationFrame(() => setGo(true)); });
    return () => { cancelAnimationFrame(id1); cancelAnimationFrame(id2); };
  }, [w, go]);
  useEffect(() => {
    if (!go) return;
    const t = setTimeout(() => setSettled(true), 1300);
    return () => clearTimeout(t);
  }, [go]);

  // Decided from the full deck size so the layout never jumps while picking
  const single = w > 0 && (w - 84) / (total - 1) >= 13;
  const cardW = single ? 84 : w < 640 ? 64 : 76;
  const h = (cardW * 527) / 300;
  const step = single ? Math.min(cardW * 0.7, (w - cardW) / Math.max(1, cards.length - 1)) : cardW * 0.5;

  let rows = [cards];
  if (!single && w > 0) {
    const per = Math.max(1, Math.floor((w - cardW) / step) + 1);
    rows = [];
    for (let i = 0; i < cards.length; i += per) rows.push(cards.slice(i, i + per));
  }

  return (
    <div ref={ref} className={`mt-10 min-h-60 py-6 transition-opacity ${disabled ? "opacity-40" : ""}`} role="group" aria-label="Face-down deck">
      {w > 0 && rows.map((row, r) => {
        const rowW = cardW + step * (row.length - 1);
        const mid = (row.length - 1) / 2;
        return (
          <div key={r} className="relative mx-auto" style={{ width: rowW, height: h, marginTop: r && !single ? -h * 0.5 : 0 }}>
            {row.map(({ d, i }, k) => {
              // "from" = where the shuffled stack sits (centre, slightly left, stack-sized); "to" = its place in the row
              const from = `translate(${(rowW - cardW) / 2 - 16}px, ${-r * (single ? 0 : h * 0.5)}px) scale(${112 / cardW})`;
              const to = `translate(${k * step}px, 0px) scale(1)`;
              return (
                <div key={d.card.name} className="absolute left-0 top-0 transition-transform duration-[700ms] ease-[cubic-bezier(.2,.8,.2,1)] motion-reduce:transition-none"
                  style={{ width: cardW, transform: go ? to : from, transitionDelay: settled ? "0ms" : `${Math.round(Math.abs(k - mid) * 8)}ms` }}>
                  <button disabled={disabled} aria-label={`Card ${i + 1} of ${total}`} onClick={() => onPick(i)}
                    className="block w-full rounded-[6%/3.5%] shadow-[-4px_0_7px_rgba(0,0,0,.55)] transition-transform duration-200 enabled:hover:-translate-y-4 enabled:focus-visible:-translate-y-4">
                    <TarotCard className="w-full" shadow={false} />
                  </button>
                </div>
              );
            })}
          </div>
        );
      })}
    </div>
  );
}

export default function Reading({ spread, credits, onSpend }) {
  const count = spread.positions.length;
  const needsAsk = spread.ask !== "none";
  const [question, setQuestion] = useState("");
  const [status, setStatus] = useState("");     // love reading
  const [who, setWho] = useState("");           // relationship reading
  const [confirmed, setConfirmed] = useState(!needsAsk);
  const [error, setError] = useState("");
  const [repeat, setRepeat] = useState(false);
  const [deck, setDeck] = useState(shuffledDeck);
  const [stage, setStage] = useState("stack"); // stack -> shuffling -> spread
  const [picks, setPicks] = useState([]);      // deck indexes, in slot order (1, 2, 3...)
  const [shown, setShown] = useState([]);      // slot indexes the user has flipped
  const [result, setResult] = useState(null);
  const [readError, setReadError] = useState(false);
  const timer = useRef();
  const asked = useRef(false);
  useEffect(() => () => clearTimeout(timer.current), []);

  const valid = question.trim() && (spread.ask !== "love" || status) && (spread.ask !== "relationship" || who.trim());
  const context = spread.ask === "love" ? `relationship status: ${status}` : spread.ask === "relationship" ? who.trim() : "";
  const full = picks.length === count;
  const allRevealed = full && shown.length === count;
  const need = count - picks.length;
  const remaining = deck.map((d, i) => ({ d, i })).filter(({ i }) => !picks.includes(i));

  const confirm = () => {
    setRepeat(recentlyAsked(question));
    rememberQuestion(question);
    setConfirmed(true);
  };

  // The deck is reshuffled with the secure RNG, THEN laid out, so the user's picks are genuinely theirs.
  const shuffle = () => {
    if (spread.cost > credits) return setError(`This reading needs ${spread.cost} credits. You have ${credits}.`);
    setError("");
    onSpend(spread.cost);
    setStage("shuffling");
    sfx.shuffle();
    timer.current = setTimeout(() => { setDeck(shuffledDeck()); setStage("spread"); }, 1900);
  };

  const pick = (i) => { sfx.pick(); setPicks((p) => [...p, i]); };
  const flip = (slot) => { sfx.flip(); setShown((s) => (s.includes(slot) ? s : [...s, slot])); };

  const startOver = () => {
    clearTimeout(timer.current);
    asked.current = false;
    setDeck(shuffledDeck()); setStage("stack"); setPicks([]); setShown([]);
    setResult(null); setReadError(false); setRepeat(false); setError("");
    setConfirmed(!needsAsk);
  };

  const speak = async () => {
    setReadError(false); setResult(null);
    try { setResult(await interpret({ question, context, spread, drawn: picks.map((i) => deck[i]) })); }
    catch { setReadError(true); }
  };

  // The written answer appears only after the last card has been revealed
  useEffect(() => {
    if (!allRevealed || asked.current) return;
    asked.current = true;
    sfx.chime();
    speak();
  }, [allRevealed]); // eslint-disable-line react-hooks/exhaustive-deps

  const locked = confirmed && needsAsk;

  return (
    <main>
      {/* 1. Title, intro and illustration */}
      <section className="container-page py-20 text-center">
        <h1 className="font-title text-4xl text-parchment sm:text-5xl">{spread.title}</h1>
        <p className="mx-auto mt-6 max-w-3xl text-xl leading-relaxed">{spread.intro}</p>
        {spread.cost === 0 && <p className="mt-2 text-parchment/70">Free, no account needed.</p>}
        <button className={`${btn} mt-8`} onClick={() => document.getElementById("reading-start")?.scrollIntoView({ behavior: "smooth" })}>Start your reading</button>
        <p className="mt-4"><Link to="/#readings" className="italic text-parchment/80 underline-offset-4 hover:underline">&gt;&gt; Go back to explore our other readings</Link></p>
        <div className="mt-10 flex justify-center" aria-hidden="true">
          {[["sun", "XIX", -12], ["moon", "XVIII", 0], ["tower", "XVI", 12]].map(([icon, n, r], i) => (
            <div key={icon} style={{ transform: `rotate(${r}deg) translateY(${i === 1 ? -10 : 8}px)` }} className="float-wrap -mx-3"><LineCard icon={icon} numeral={n} dark className="float-card w-24 sm:w-28" /></div>
          ))}
        </div>
      </section>

      <section id="reading-start" className="container-page scroll-mt-4 py-20 text-center">
        <Divider />
        <div className="mt-5 flex justify-end">{stage !== "stack" && <button onClick={startOver} className="text-gold underline-offset-4 hover:underline">Start over</button>}</div>

        {/* 2. Breathing step */}
        <h2 className={h2}>Relax and clear your head</h2>
        <p className="mt-3 text-xl">The cards pick up on your energy. Take a few deep breaths and clear your mind.</p>

        {/* 3. Question step (confirmed before the cards can be drawn) */}
        {needsAsk && (
          <div className="mx-auto mt-14 max-w-2xl text-left">
            <h2 className={`${h2} text-center`}>{spread.heading}</h2>
            <p className="mt-3 text-center text-xl">{spread.askText}</p>

            {spread.ask === "love" && (
              <fieldset className="mt-6" disabled={locked}>
                <legend className="mb-2 block text-center font-display text-lg">What is your current relationship status?</legend>
                <div className="flex flex-wrap justify-center gap-3">
                  {STATUSES.map((s) => (
                    <button key={s} type="button" aria-pressed={status === s} onClick={() => setStatus(s)}
                      className={`rounded-full border px-5 py-2 transition ${status === s ? "border-gold bg-gold text-night" : "border-gold/50 hover:border-gold"}`}>{s}</button>
                  ))}
                </div>
              </fieldset>
            )}

            {spread.ask === "relationship" && (
              <div className="mt-6">
                <label htmlFor="who" className="block font-display text-lg">Who is this person to you?</label>
                <input id="who" value={who} readOnly={locked} onChange={(e) => setWho(e.target.value)} placeholder="e.g. Sam, my best friend" className={`${field} mt-2`} />
              </div>
            )}

            <p className="mt-6 text-center text-parchment/70">Not sure what to ask? Tap an example:</p>
            <div className="mt-3 flex flex-wrap justify-center gap-2">
              {spread.examples.map((ex) => {
                const selected = question.trim() === ex.trim();
                return (
                  <button
                    key={ex}
                    type="button"
                    disabled={locked}
                    aria-pressed={selected}
                    onClick={() => setQuestion(ex)}
                    className={`rounded-full border px-4 py-1 text-base transition disabled:opacity-50 ${
                      selected
                        ? "border-gold bg-gold text-night font-semibold shadow-[0_0_18px_rgba(212,166,74,.45)]"
                        : "border-gold/40 text-parchment hover:border-gold"
                    }`}
                  >
                    {ex}
                  </button>
                );
              })}
            </div>

            <label htmlFor="q" className="sr-only">Your question</label>
            <textarea id="q" rows={4} value={question} readOnly={locked} onChange={(e) => setQuestion(e.target.value)} placeholder="Type your own question…" className={`${field} mt-5`} />
            <p className="mt-2 text-md text-parchment/60">Share details about your situation: the more you share, the more relevant the reading.</p>
            {repeat && <p role="status" className="mt-3 text-base italic text-gold">You asked this question recently. Tarot works best when you wait about two weeks, unless something has changed.</p>}

            <div className="mt-6 text-center">
              {!confirmed
                ? <button className={btn} disabled={!valid} onClick={confirm}>Confirm</button>
                : <p className="font-display text-lg text-gold">✓ Question confirmed</p>}
              <p className="mt-3 text-parchment/70">
                {!confirmed ? (valid ? "Confirm your question to draw the cards." : spread.ask === "love" ? "Choose your status and type a question to continue." : spread.ask === "relationship" ? "Describe the person and type a question to continue." : "Type a question to continue.") : ""}
              </p>
            </div>
          </div>
        )}

        {/* 4. Choose your cards */}
        <h2 className={`${h2} mt-14`}>Choose your cards with intention</h2>
        <p className="mt-3 text-xl">{spread.focus}, press the button to shuffle, then draw {count} card{count > 1 ? "s" : ""}.</p>

        <div className="mt-8 mb-20">
          {stage === "stack" && (
            <>
              <button className={btn} disabled={!confirmed} onClick={shuffle}>Shuffle the cards</button>
              <p className="mt-2 text-parchment/70">{spread.cost ? `${spread.cost} credits` : "Free"}</p>
              {error && <p role="alert" className="mt-2 text-crimson">{error}</p>}
            </>
          )}
          {stage === "shuffling" && <p className={`font-display ${hint}`}>Shuffling…</p>}
          {stage === "spread" && !full && <p className={hint}>You still have to pick {need} card{need > 1 ? "s" : ""}</p>}
          {full && !allRevealed && <p className={hint}>Tap each card below to reveal it, in any order</p>}
        </div>

        {stage !== "spread" && (
          <div className="deck-float relative mx-auto mt-10 h-60 w-36" aria-hidden="true">
            <Astrolabe className="pointer-events-none absolute left-1/2 top-1/2 h-[20rem] w-[20rem] md:h-[22rem] md:w-[22rem] max-w-none -translate-x-1/2 -translate-y-1/2 opacity-40" />
            {Array.from({ length: 12 }, (_, i) => (
              <div key={i} className={`absolute rounded-[6%/3.5%] shadow-[0_0_0_1px_rgba(246,234,210,.65),3px_3px_7px_rgba(0,0,0,.6)] ${stage === "shuffling" ? "riffle" : ""}`}
                style={{ left: i * 3, top: i * 3, zIndex: 12 - i, "--dx": i % 2 ? "70px" : "-70px", "--rot": i % 2 ? "6deg" : "-6deg", "--d": `${i * 0.05}s` }}>
                <TarotCard className="w-28" shadow={false} />
              </div>
            ))}
          </div>
        )}
        {stage === "spread" && <Fan cards={remaining} total={deck.length} disabled={full} onPick={pick} />}

        {/* 5. Slots: picked cards land in order; click any one to flip it in place */}
        <div className="mt-20 flex flex-wrap justify-center gap-6 sm:gap-10">
          {spread.positions.map((pos, i) => {
            const p = picks[i] !== undefined ? deck[picks[i]] : null;
            const open = shown.includes(i);
            return (
              <div key={pos} className="flex w-24 flex-col items-center gap-3 text-center sm:w-28">
                {!p && <div className="flex aspect-[300/527] w-24 items-center justify-center rounded-[6%/3.5%] border border-dashed border-gold/40 bg-violet/30 font-title text-3xl text-gold/40 sm:w-28">{i + 1}</div>}
                {p && !open && (
                  <button type="button" onClick={() => flip(i)} aria-label={`Reveal card ${i + 1}: ${pos}`}
                    className="rounded-[6%/3.5%] ring-2 ring-gold/70 transition-transform hover:-translate-y-1 focus-visible:-translate-y-1">
                    <TarotCard card={p.card} reversed={p.reversed} />
                  </button>
                )}
                {p && open && <TarotCard card={p.card} reversed={p.reversed} faceUp />}
                <span className="font-display text-md md:text-xl leading-tight">{pos}</span>
                {open && <span className="text-base md:text-lg font-bold italic text-gold">{p.card.name}{p.reversed ? " (reversed)" : ""}</span>}
              </div>
            );
          })}
        </div>

        {/* 6. The answer, last */}
        {allRevealed && (
          <div className="mx-auto mt-14 max-w-4xl space-y-8 text-left">
            {!result && !readError && <TarotLoader />}
            {readError && (
              <div role="alert" className="rounded-md border border-crimson/60 bg-crimson/10 p-6 text-center">
                <p className="font-display text-xl">The cards are quiet right now.</p>
                <p className="mt-1 text-parchment/80">Something went wrong while reading them. Your cards are still here.</p>
                <button className={`${btn} mt-4`} onClick={speak}>Try again</button>
              </div>
            )}
            {result?.verdict && <p className="text-center font-title text-2xl text-gold">{result.verdict}</p>}
            {result?.sections.map((s) => (
              <article key={s.position} className="border-l-2 border-gold pl-5">
                <h3 className="font-display text-xl text-gold">{s.position}: {s.title}</h3>
                <p className="mt-2 leading-relaxed">{s.text}</p>
              </article>
            ))}
            {result?.summary && <ReadingSummary summary={result.summary} delay={0.3 + result.sections.length * 0.15} />}
            {result && (
              <>
                <p className="text-md font-bold italic text-[#b98cff]">PS: This reading offers insight and reflection. It does not replace your own judgement, intuition or free will. Take what resonates, weigh it against your life, and keep the final decision in your own hands.</p>
                <div className="text-center"><button className={btn} onClick={startOver}>Start over</button></div>
              </>
            )}
          </div>
        )}
      </section>

      <ReadingGuide spread={spread} />

      <ReadingsRow exclude={spread.id} />
    </main>
  );
}
