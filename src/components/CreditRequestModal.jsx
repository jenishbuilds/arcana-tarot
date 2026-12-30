import { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import { SITE } from "../config.js";
import { sendCreditRequest } from "../lib/credits.js";

export default function CreditRequestModal({ pack, onClose }) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [note, setNote] = useState("");
  const [status, setStatus] = useState("idle"); // idle | sending | sent | error
  const [error, setError] = useState("");

  useEffect(() => {
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e) => {
      if (e.key === "Escape" && status !== "sending") onClose?.();
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prev;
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

  return createPortal(
    <div
      style={{
        position: "fixed",
        inset: 0,
        zIndex: 999999,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        padding: "16px",
        background: "rgba(0,0,0,0.78)",
        overflowY: "auto",
      }}
      role="dialog"
      aria-modal="true"
      aria-labelledby="credit-modal-title"
      onClick={(e) => {
        if (e.target === e.currentTarget && status !== "sending") onClose?.();
      }}
    >
      <div
        style={{
          position: "relative",
          width: "100%",
          maxWidth: "440px",
          margin: "auto",
          borderRadius: "16px",
          border: "2px solid rgba(212,166,74,0.75)",
          background: "#1a0f33",
          padding: "24px",
          boxShadow: "0 25px 80px rgba(0,0,0,1)",
          color: "#f6ead2",
          textAlign: "left",
        }}
      >
        <div className="flex items-start justify-between gap-3">
          <div>
            <p className="font-display text-xs uppercase tracking-[0.2em] text-gold/80">
              Purchase request
            </p>
            <h3 id="credit-modal-title" className="mt-1 font-title text-2xl leading-tight text-gold">
              {pack}
            </h3>
          </div>
          <button
            onClick={onClose}
            disabled={status === "sending"}
            className="grid h-9 w-9 shrink-0 place-items-center rounded-full border border-gold/40 text-lg text-parchment hover:border-gold hover:text-gold disabled:opacity-40"
            aria-label="Close"
          >
            ✕
          </button>
        </div>

        <div className="mt-4 h-px w-full bg-gold/30" />

        {status === "sent" ? (
          <div className="mt-6 text-center">
            <div className="mx-auto grid h-16 w-16 place-items-center rounded-full border-2 border-gold bg-[#0b0520] text-3xl text-gold">
              ✓
            </div>
            <p className="mt-4 font-display text-xl text-gold">Request sent</p>
            <p className="mt-2 text-lg text-parchment/90">
              We’ll reply to <span className="text-gold">{email}</span> with payment instructions and your redeem code.
            </p>
            <button
              onClick={onClose}
              className="mt-6 rounded-full bg-parchment px-8 py-3 font-display text-lg text-night transition hover:bg-gold"
            >
              Done
            </button>
          </div>
        ) : (
          <>
            <p className="mt-4 text-lg leading-snug text-parchment/90">
              Send us your details and we will reply by email with payment instructions and a redeem code.
            </p>

            <form onSubmit={submit} className="mt-5 space-y-3.5">
              <input
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                disabled={status === "sending"}
                placeholder="Your name"
                className="w-full rounded-xl border border-gold/50 bg-[#0b0520] px-4 py-3 text-base text-parchment placeholder:text-parchment/45 focus:border-gold focus:outline-none disabled:opacity-60"
              />
              <input
                required
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                disabled={status === "sending"}
                placeholder="Your email"
                className="w-full rounded-xl border border-gold/50 bg-[#0b0520] px-4 py-3 text-base text-parchment placeholder:text-parchment/45 focus:border-gold focus:outline-none disabled:opacity-60"
              />
              <textarea
                rows={3}
                value={note}
                onChange={(e) => setNote(e.target.value)}
                disabled={status === "sending"}
                placeholder="Optional note (e.g. preferred payment method)"
                className="w-full resize-none rounded-xl border border-gold/50 bg-[#0b0520] px-4 py-3 text-base text-parchment placeholder:text-parchment/45 focus:border-gold focus:outline-none disabled:opacity-60"
              />

              {status === "error" && (
                <p role="alert" className="rounded-lg border border-crimson/60 bg-crimson/15 px-3 py-2 text-sm text-parchment">
                  {error} You can also email us at <span className="text-gold">{SITE.email}</span>.
                </p>
              )}

              <div className="flex flex-col-reverse gap-3 pt-2 sm:flex-row sm:justify-end">
                <button
                  type="button"
                  onClick={onClose}
                  disabled={status === "sending"}
                  className="rounded-full border border-gold/50 px-6 py-2.5 font-display text-base text-parchment hover:border-gold disabled:opacity-40"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={status === "sending"}
                  className="rounded-full bg-parchment px-7 py-2.5 font-display text-lg text-night transition hover:bg-gold disabled:cursor-wait disabled:opacity-70"
                >
                  {status === "sending" ? "Sending…" : "Send request"}
                </button>
              </div>
            </form>
          </>
        )}
      </div>
    </div>,
    document.body
  );
}