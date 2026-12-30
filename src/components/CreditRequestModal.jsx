import { useEffect, useState } from "react";
import { SITE } from "../config.js";
import { sendCreditRequest } from "../lib/credits.js";

export default function CreditRequestModal({ pack, onClose }) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [note, setNote] = useState("");
  const [status, setStatus] = useState("idle"); // idle | sending | sent | error
  const [error, setError] = useState("");

  // Lock page scroll + Esc to close
  useEffect(() => {
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e) => {
      if (e.key === "Escape" && status !== "sending") onClose?.();
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKey);
    };
  }, [onClose, status]);

  const submit = async (e) => {
    e.preventDefault();
    setStatus("sending");
    setError("");
    try {
      await sendCreditRequest({ name, email, pack, note });
      setStatus("sent");
    } catch (err) {
      setStatus("error");
      setError(err.message || "Something went wrong. Please try again.");
    }
  };

  return (
    <div
      className="fixed inset-0 z-[999] flex items-center justify-center overflow-y-auto bg-night/80 p-4 backdrop-blur-md"
      role="dialog"
      aria-modal="true"
      aria-labelledby="credit-modal-title"
      onClick={(e) => {
        if (e.target === e.currentTarget && status !== "sending") onClose?.();
      }}
    >
      <div className="relative my-auto w-full max-w-md rounded-2xl border border-gold/50 bg-gradient-to-b from-[#221048] to-[#150b2e] p-6 shadow-[0_0_60px_rgba(212,166,74,.28),0_20px_50px_rgba(0,0,0,.8)] sm:p-8">
        {/* Corner glyphs */}
        <span aria-hidden="true" className="pointer-events-none absolute left-3 top-3 text-xs text-gold/50">✦</span>
        <span aria-hidden="true" className="pointer-events-none absolute right-3 top-3 text-xs text-gold/50">✦</span>
        <span aria-hidden="true" className="pointer-events-none absolute bottom-3 left-3 text-xs text-gold/50">✦</span>
        <span aria-hidden="true" className="pointer-events-none absolute bottom-3 right-3 text-xs text-gold/50">✦</span>

        {/* Header — centered text & close button in top-right */}
        <div className="relative pr-10 text-center">
          <p className="font-display text-xs uppercase tracking-[.22em] text-gold/80">Purchase request</p>
          <h3
            id="credit-modal-title"
            className="mt-2 font-title text-2xl leading-tight text-gold sm:text-3xl"
          >
            {pack}
          </h3>
          <button
            onClick={onClose}
            disabled={status === "sending"}
            className="absolute -top-1 right-0 grid h-9 w-9 place-items-center rounded-full border border-gold/30 text-parchment/75 transition hover:border-gold hover:text-gold disabled:opacity-40"
            aria-label="Close"
          >
            ✕
          </button>
        </div>

        <div className="mt-4 flex items-center gap-3 text-gold/60" aria-hidden="true">
          <span className="h-px flex-1 bg-gold/30" />
          <span className="text-sm">☾</span>
          <span className="h-px flex-1 bg-gold/30" />
        </div>

        {status === "sent" ? (
          <div className="mt-6 text-center">
            <div className="mx-auto grid h-16 w-16 place-items-center rounded-full border-2 border-gold bg-night/60 text-3xl text-gold shadow-[0_0_30px_rgba(212,166,74,.5)]">
              ✓
            </div>
            <p className="mt-4 font-display text-xl text-gold">Request sent</p>
            <p className="mx-auto mt-2 max-w-sm leading-snug text-parchment/85">
              Your request has reached us. We’ll reply to{" "}
              <span className="text-gold">{email}</span> with payment instructions and your redeem code.
            </p>
            <button
              onClick={onClose}
              className="mt-6 inline-block rounded-full bg-parchment px-8 py-3 font-display text-lg text-night transition hover:bg-gold"
            >
              Done
            </button>
          </div>
        ) : (
          <>
            <p className="mx-auto mt-4 max-w-sm text-center text-lg leading-snug text-parchment/85">
              Send us your details and we will reply by email with payment instructions and a redeem code.
            </p>

            <form onSubmit={submit} className="mt-5 space-y-3.5">
              <input
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                disabled={status === "sending"}
                placeholder="Your name"
                className="w-full rounded-xl border border-gold/35 bg-night/60 px-4 py-3 text-parchment placeholder:text-parchment/40 transition focus:border-gold focus:outline-none focus:ring-2 focus:ring-gold/25 disabled:opacity-60"
              />
              <input
                required
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                disabled={status === "sending"}
                placeholder="Your email"
                className="w-full rounded-xl border border-gold/35 bg-night/60 px-4 py-3 text-parchment placeholder:text-parchment/40 transition focus:border-gold focus:outline-none focus:ring-2 focus:ring-gold/25 disabled:opacity-60"
              />
              <textarea
                rows={3}
                value={note}
                onChange={(e) => setNote(e.target.value)}
                disabled={status === "sending"}
                placeholder="Optional note (e.g. preferred payment method)"
                className="w-full resize-none rounded-xl border border-gold/35 bg-night/60 px-4 py-3 text-parchment placeholder:text-parchment/40 transition focus:border-gold focus:outline-none focus:ring-2 focus:ring-gold/25 disabled:opacity-60"
              />

              {status === "error" && (
                <p role="alert" className="rounded-lg border border-crimson/50 bg-crimson/10 px-3 py-2 text-sm text-parchment">
                  {error} You can also email us at <span className="text-gold">{SITE.email}</span>.
                </p>
              )}

              <div className="flex flex-col-reverse gap-3 pt-2 sm:flex-row sm:justify-center">
                <button
                  type="button"
                  onClick={onClose}
                  disabled={status === "sending"}
                  className="rounded-full border border-gold/40 px-6 py-2.5 font-display text-parchment/85 transition hover:border-gold disabled:opacity-40"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={status === "sending"}
                  className="rounded-full bg-parchment px-7 py-2.5 font-display text-lg text-night shadow-[0_0_24px_rgba(246,234,210,.25)] transition hover:bg-gold disabled:cursor-wait disabled:opacity-70"
                >
                  {status === "sending" ? "Sending…" : "Send request"}
                </button>
              </div>
            </form>
          </>
        )}
      </div>
    </div>
  );
}