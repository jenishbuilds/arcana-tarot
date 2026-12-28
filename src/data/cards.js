// Full 78-card Rider-Waite-Smith deck. Images live in /public/cards (1909 artwork, public domain).
const major = [
  ["The Fool", "0", "new beginnings and trust in the leap", "recklessness or hesitation at the edge"],
  ["The Magician", "I", "will, skill and resources aligned", "scattered talent or misused influence"],
  ["The High Priestess", "II", "intuition and hidden knowledge", "ignored instincts, secrets kept too long"],
  ["The Empress", "III", "nurture, abundance and creativity", "smothering or creative block"],
  ["The Emperor", "IV", "structure, authority and stability", "rigidity or a struggle for control"],
  ["The Hierophant", "V", "tradition, teachers and shared values", "breaking convention, questioning rules"],
  ["The Lovers", "VI", "union, alignment and honest choice", "disharmony or a choice avoided"],
  ["The Chariot", "VII", "drive, focus and victory through discipline", "lost direction or forced momentum"],
  ["Strength", "VIII", "quiet courage and gentle mastery", "self-doubt or depleted resolve"],
  ["The Hermit", "IX", "solitude, reflection and inner guidance", "isolation or refusing to look inward"],
  ["Wheel of Fortune", "X", "cycles turning and fortunate change", "resisting change, a run of bad timing"],
  ["Justice", "XI", "fairness, truth and cause and effect", "imbalance or avoiding accountability"],
  ["The Hanged Man", "XII", "pause, surrender and a new perspective", "stalling or needless sacrifice"],
  ["Death", "XIII", "endings that clear the way for renewal", "clinging to what has already finished"],
  ["Temperance", "XIV", "balance, patience and blending opposites", "excess or being out of rhythm"],
  ["The Devil", "XV", "attachment, temptation and shadow patterns", "breaking free of a hold"],
  ["The Tower", "XVI", "sudden upheaval that exposes what is false", "fear of change, a slow collapse"],
  ["The Star", "XVII", "hope, healing and renewed faith", "discouragement or lost inspiration"],
  ["The Moon", "XVIII", "illusion, dreams and the unconscious", "confusion lifting, fears named"],
  ["The Sun", "XIX", "joy, clarity and vitality", "dimmed optimism or delayed success"],
  ["Judgement", "XX", "reckoning, awakening and a calling", "self-criticism or ignoring the call"],
  ["The World", "XXI", "completion, wholeness and arrival", "loose ends or a goal not yet closed"],
].map(([name, numeral, upright, reversed], i) => ({
  name, numeral, upright, reversed,
  image: `${import.meta.env.BASE_URL}cards/${String(i).padStart(2, "0")}-${name.split(" ").map((w) => w[0].toUpperCase() + w.slice(1)).join("")}.webp`,
}));

const suits = [
  ["Wands", "passion and ambition"],
  ["Cups", "emotion and relationships"],
  ["Swords", "thought and conflict"],
  ["Pentacles", "work and the material world"],
];

const ranks = [
  ["Ace", "a fresh beginning", "a delayed start"], ["Two", "balance and choice", "indecision"],
  ["Three", "growth and collaboration", "misaligned effort"], ["Four", "stability and rest", "stagnation"],
  ["Five", "conflict and challenge", "tension easing"], ["Six", "progress and harmony", "stalled progress"],
  ["Seven", "perseverance and review", "doubt and scattered effort"], ["Eight", "movement and mastery", "haste or a blocked flow"],
  ["Nine", "resilience near the finish", "exhaustion and fear"], ["Ten", "culmination and weight", "burden or overload"],
  ["Page", "curiosity and fresh news", "immaturity or a missed message"], ["Knight", "action and pursuit", "impulsiveness or delay"],
  ["Queen", "care and inner mastery", "care out of balance"], ["King", "command and experience", "control misused"],
];

const minor = suits.flatMap(([suit, theme]) =>
  ranks.map(([rank, up, rev], i) => ({
    name: `${rank} of ${suit}`,
    numeral: rank.length <= 5 ? rank : rank.slice(0, 1),
    upright: `${up} in matters of ${theme}`,
    reversed: `${rev} in matters of ${theme}`,
    image: `${import.meta.env.BASE_URL}cards/${suit}${String(i + 1).padStart(2, "0")}.webp`,
  }))
);

export const CARDS = [...major, ...minor];
