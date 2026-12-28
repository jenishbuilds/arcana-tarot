import { CARDS } from "../data/cards.js";

// Each spread is plain config. Add a new reading by adding an object here.
// ask: "none" (no question box) | "question" | "love" (status + question) | "relationship" (who + question)
// `cost` values are placeholders: tune them to your own pricing.
export const SPREADS = [
  {
    id: "day", icon: "☉", title: "Card of the day", blurb: "Set the tone for your day", cost: 0, ask: "none",
    intro: "Draw one card to set the tone for your day. It is free, needs no question and takes less than a minute.",
    focus: "Focus on your day",
    positions: ["Your card of the day"],
  },
  {
    id: "yesno", icon: "☽", title: "Yes/No Reading", blurb: "A quick answer to a simple question", cost: 0, ask: "none",
    intro: "A one-card Yes or No reading gives a quick, simple answer to a pressing question. The answer is general, so for more depth try the 5-card Question reading.",
    focus: "Focus on your question",
    positions: ["Your Yes/No answer"],
  },
  {
    id: "choice", icon: "⚜", title: "Two Choices Reading", blurb: "Navigate between two options", cost: 3, ask: "question",
    intro: "Standing at a crossroads? This 6-card reading looks at your situation, what each option stands for and where each could lead, then gives you advice.",
    heading: "Focus on the two options you have",
    askText: "Phrase your question like this: “Should I … (option 1) or … (option 2)?” Define both options clearly.",
    focus: "Focus on the two options you have",
    examples: ["Should I change jobs (option 1) or stay (option 2)?", "Should I move now (option 1) or wait a while (option 2)?", "Should I stay in this relationship (option 1) or end it (option 2)?", "Should I make the first move (option 1) or let things unfold (option 2)?"],
    positions: ["Current situation", "What option 1 represents", "Option 1 potential outcome", "What option 2 represents", "Option 2 potential outcome", "Advice"],
  },
  {
    id: "love", icon: "♡", title: "Love reading", blurb: "Explore what is ahead in your love life", cost: 3, ask: "love",
    intro: "This 5-card love reading looks at your romantic life: where you stand, your strength, your challenge, the advice you need and where things are heading.",
    heading: "Focus on your love life",
    askText: "First tell us your relationship status, then type your question. The more you share, the more personal the reading.",
    focus: "Focus on your love life",
    examples: ["What does my love life look like this year?", "Will I meet someone special soon?", "Where is my relationship heading?", "How can I invite a committed relationship?", "How can I bring the spark back?", "We broke up. Should I move on?"],
    positions: ["Current situation", "Strength", "Challenge", "Advice", "Answer"],
  },
  {
    id: "relationship", icon: "∞", title: "Relationship Reading", blurb: "Gain clarity on a relationship", cost: 4, ask: "relationship",
    intro: "This 7-card reading is for any relationship: a partner, friend, family member or colleague. It looks at both people, their needs and intentions, and how the bond may evolve.",
    heading: "Focus on your relationship",
    askText: "First describe who this person is to you, then type your question.",
    focus: "Focus on your relationship",
    examples: ["How will our friendship evolve?", "How can I improve my relationship with them?", "How can I work better with them?", "Should I trust this new person in my life?"],
    positions: ["The 1st person", "Needs", "The 2nd person", "Intentions", "Current relationship", "Future relationship", "Advice"],
  },
  {
    id: "question", icon: "✦", title: "Question Reading", blurb: "A clear answer to any question", cost: 3, ask: "question",
    intro: "This 5-card reading goes deep on any question about money, career, family, love or another part of life. Please avoid health questions.",
    heading: "Focus on your question",
    askText: "Ask almost anything, except health-related questions. Share some context for a more tailored reading.",
    focus: "Focus on your question",
    examples: ["What will be the main theme of my year?", "Will I find love in the next six months?", "Should I change jobs?", "Will my project succeed?"],
    positions: ["Current situation", "Strength", "Challenge", "Advice", "Answer"],
  },
  {
    id: "month", icon: "☾", title: "Month-Ahead Reading", blurb: "See what the next four weeks hold", cost: 4, ask: "question",
    intro: "A 6-card reading for the coming month: the general energy, your challenge, advice, and what to expect in love, work and money.",
    heading: "Focus on the month ahead",
    askText: "Tell us what you would like the next four weeks to be about, or ask what to expect overall.",
    focus: "Focus on the month ahead",
    examples: ["What should I expect this month?", "How can I make the most of the next four weeks?", "What do I need to know before the month begins?"],
    positions: ["General energy", "Challenge", "Advice", "Love", "Work", "Money"],
  },
];

// Unbiased random integer using the browser's secure RNG
function randInt(max) {
  const limit = Math.floor(0x100000000 / max) * max;
  const buf = new Uint32Array(1);
  do crypto.getRandomValues(buf); while (buf[0] >= limit);
  return buf[0] % max;
}

// Fisher-Yates shuffle. The order is fixed BEFORE the user picks, so the cards they choose are truly theirs.
export function shuffledDeck() {
  const deck = CARDS.map((card) => ({ card, reversed: randInt(4) === 0 }));
  for (let i = deck.length - 1; i > 0; i--) {
    const j = randInt(i + 1);
    [deck[i], deck[j]] = [deck[j], deck[i]];
  }
  return deck;
}
