// Remembers recent questions in this browser only, to warn about asking the same one twice
const KEY = "arcana-questions";
const TWO_WEEKS = 14 * 24 * 60 * 60 * 1000;
const norm = (q) => q.toLowerCase().replace(/[^\p{L}\p{N}\s]/gu, "").replace(/\s+/g, " ").trim();

function load() { try { return JSON.parse(localStorage.getItem(KEY)) || []; } catch { return []; } }

export function recentlyAsked(question) {
  const n = norm(question);
  return !!n && load().some((e) => e.q === n && Date.now() - e.t < TWO_WEEKS);
}

export function rememberQuestion(question) {
  const n = norm(question);
  if (!n) return;
  const list = load().filter((e) => Date.now() - e.t < TWO_WEEKS && e.q !== n);
  try { localStorage.setItem(KEY, JSON.stringify([...list, { q: n, t: Date.now() }].slice(-50))); } catch { /* storage full or blocked */ }
}
