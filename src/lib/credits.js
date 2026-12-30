// Handles redeem codes and real credit requests (via Web3Forms).
import { SITE } from "../config.js";

const USED_KEY = "arcana-used-codes";

function loadUsed() {
  try { return JSON.parse(localStorage.getItem(USED_KEY)) || []; }
  catch { return []; }
}

// Add or change redeem codes here.
// Format example: ARCANA-<credits>-<code>
const VALID_CODES = {
  "ARCANA-10-DEMO": 10,
  "ARCANA-25-DEMO": 25,
  "ARCANA-60-DEMO": 60,
  "ARCANA-25-K9F2": 25,
  "ARCANA-60-M4X8": 60,
};

export function redeemCode(raw) {
  const code = String(raw || "").trim().toUpperCase();
  if (!code) return { ok: false, error: "Enter a code." };
  if (loadUsed().includes(code)) return { ok: false, error: "This code has already been used." };
  const credits = VALID_CODES[code];
  if (!credits) return { ok: false, error: "That code is not valid." };
  const used = loadUsed();
  used.push(code);
  try { localStorage.setItem(USED_KEY, JSON.stringify(used)); } catch { /* ignore */ }
  return { ok: true, credits };
}

// Sends the credit request directly to your inbox using Web3Forms
export async function sendCreditRequest({ name, email, pack, note }) {
  const res = await fetch("https://api.web3forms.com/submit", {
    method: "POST",
    headers: { "Content-Type": "application/json", Accept: "application/json" },
    body: JSON.stringify({
      access_key: SITE.web3formsKey,
      subject: `Arcana credit request — ${pack}`,
      from_name: "Arcana Credit Requests",
      name,
      email,
      pack,
      message: note ? note : "(no note provided)",
    }),
  });
  const data = await res.json();
  if (!data.success) throw new Error(data.message || "Could not send request.");
  return data;
}