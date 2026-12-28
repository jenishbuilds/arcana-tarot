// Local placeholder interpreter so the app works with no backend.
// TO USE A REAL AI: replace the body with
//   const res = await fetch("/api/interpret", { method: "POST", body: JSON.stringify({ question, context, spread, drawn }) });
// and call the LLM from YOUR SERVER. Never put an API key in React code.
// Keep the same return shape: { sections, verdict, summary } (see summarize() for the summary fields).

const meaning = ({ card, reversed }) => (reversed ? card.reversed : card.upright);
const label = ({ card, reversed }) => `${card.name}${reversed ? " reversed" : ""}`;
const isMajor = (card) => /\/cards\/\d\d-/.test(card.image);
const suitOf = (card) => (isMajor(card) ? "Major" : card.name.split(" of ")[1]);
const ELEMENTS = {
  Wands: ["Fire", "drive and ambition"], Cups: ["Water", "feeling and connection"], Swords: ["Air", "thought and truth"],
  Pentacles: ["Earth", "work and stability"], Major: ["Spirit", "big life themes"],
};

// The closing "whole picture": situation, key themes, a guide card and one concrete step
function summarize(question, context, spread, drawn) {
  const total = drawn.length;
  const flipped = drawn.filter((d) => d.reversed).length;
  const major = drawn.filter((d) => isMajor(d.card)).length;

  const counts = {};
  drawn.forEach((d) => { const k = suitOf(d.card); counts[k] = (counts[k] || 0) + 1; });
  const top = Object.entries(counts).sort((a, b) => b[1] - a[1]);
  const tied = top.length > 1 && top[0][1] === top[1][1];
  const element = tied ? { name: "Balanced", note: "no single theme leads" } : { name: ELEMENTS[top[0][0]][0], note: ELEMENTS[top[0][0]][1] };

  let tone = { key: "open", label: "Flowing", text: "The energy around you is largely open and flowing." };
  if (flipped > total / 2) tone = { key: "inward", label: "Inward", text: "Much of the energy is turned inward or blocked, which suggests this is a time to reflect before you act." };
  else if (flipped > 0) tone = { key: "mixed", label: "Mixed", text: "The energy is mostly moving forward, with a few areas that ask for patience." };

  const weight = major >= total / 2 && major > 0
    ? `With ${major} of ${total} card${total > 1 ? "s" : ""} from the Major Arcana, this is a moment of real significance.`
    : major === 0 ? "Every card is from the Minor Arcana, so the focus is on everyday matters you can influence directly."
    : "A mix of major and minor cards points to both a bigger theme and practical details.";
  const lead = tied ? "" : ` The ${element.name.toLowerCase()} element leads, so ${element.note} sit at the centre of this reading.`;

  const guide = drawn[total - 1];
  const step = guide.reversed
    ? `Because it appears reversed, pause and look honestly at ${guide.card.reversed}, then choose one small step that restores balance.`
    : `Let ${guide.card.upright} be your focus, and choose one concrete step this week that responds to it.`;
  const closing = "Keep your attention on what you can influence, trust your own judgement, and come back to these cards in about two weeks to see what has shifted.";

  return {
    question, context,
    situation: `${tone.text} ${weight}${lead}`,
    solution: `Your most useful guide is ${label(guide)}. ${step} ${closing}`,
    tone, stats: { total, major, reversed: flipped, element },
    themes: drawn.map((d, i) => ({ position: spread.positions[i], name: label(d), text: meaning(d) })),
    cards: drawn.map((d, i) => ({ card: d.card, reversed: d.reversed, position: spread.positions[i] })),
    guide: { card: guide.card, reversed: guide.reversed, name: label(guide) },
    step, closing,
  };
}

export async function interpret({ question, context = "", spread, drawn }) {
  await new Promise((r) => setTimeout(r, 1200));

  const sections = drawn.map((d, i) => ({
    position: spread.positions[i],
    title: `${d.card.name}${d.reversed ? " (reversed)" : ""}`,
    text: `${d.reversed ? "Reversed, this card speaks of" : "This card speaks of"} ${meaning(d)}.${
      question ? ` Held beside your question, “${question}”, it asks what you are ready to act on, and what you are still holding back.` : " Let it colour how you meet the day."
    }`,
  }));

  let verdict = null;
  if (spread.id === "yesno") verdict = drawn[0].reversed ? "The cards lean towards no." : "The cards lean towards yes.";

  return { sections, verdict, summary: summarize(question, context, spread, drawn) };
}
