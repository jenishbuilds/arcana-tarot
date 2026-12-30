import { useEffect, useLayoutEffect, useRef } from "react";
import { Ambient, Sparkles } from "./Magic.jsx";
import { Link, Outlet, useLocation } from "react-router-dom";
import { SITE } from "../config.js";
import { SPREADS } from "../lib/deck.js";

const link = "text-parchment/80 underline-offset-4 hover:text-gold hover:underline text-base sm:text-lg";

export default function Layout({ credits, isAdmin, soundOn, onSound }) {
  const { pathname, hash } = useLocation();
  const navRef = useRef(null);

  // Close any open <details> dropdown when clicking outside it (or pressing Escape)
  useEffect(() => {
    const closeAll = (except) => {
      navRef.current?.querySelectorAll("details[open]").forEach((d) => {
        if (d !== except) d.removeAttribute("open");
      });
    };
    const onPointerDown = (e) => {
      const open = navRef.current?.querySelector("details[open]");
      if (!open) return;
      if (!open.contains(e.target)) closeAll(null);
    };
    const onKeyDown = (e) => {
      if (e.key === "Escape") closeAll(null);
    };
    document.addEventListener("pointerdown", onPointerDown);
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("pointerdown", onPointerDown);
      document.removeEventListener("keydown", onKeyDown);
    };
  }, []);

  return (
    <>
      <Ambient /><Sparkles />
      <div className="relative z-10 flex min-h-screen flex-col">
        <header className="relative z-50 border-b border-gold/30 bg-night/80 backdrop-blur-sm">
          <div className="container-page flex items-center justify-between gap-2 py-3 sm:gap-4 sm:py-5">
            {/* Brand — never wraps */}
            <Link
              to="/"
              className="shrink-0 whitespace-nowrap font-title text-lg leading-none text-gold sm:text-2xl"
            >
              {SITE.name} <span aria-hidden="true">∞</span>
            </Link>

            {/* Nav */}
            <div className="flex min-w-0 flex-wrap items-center gap-x-4 gap-y-1 sm:gap-x-6">
              <nav ref={navRef} aria-label="Main" className="flex items-center gap-3 text-base sm:gap-5 sm:text-lg">
                <details className="relative z-[999]">
                  <summary className="cursor-pointer list-none whitespace-nowrap font-display text-parchment hover:text-gold">
                    Tarot <span className="hidden sm:inline">Readings</span>
                    <span aria-hidden="true" className="ml-0.5">▾</span>
                  </summary>
                  <ul className="absolute left-0 top-full z-[999] mt-2 max-h-[65vh] min-w-50 overflow-y-auto rounded-lg border border-gold/60 bg-[#0c0622] p-2 shadow-[0_20px_50px_rgba(0,0,0,.95),0_0_24px_rgba(212,166,74,.18)] sm:w-64">
                    {SPREADS.map((s) => (
                      <li key={s.id}>
                        <Link
                          to={`/spread_types/${s.id}`}
                          onClick={(e) => e.currentTarget.closest("details").removeAttribute("open")}
                          className="block rounded-md px-3 py-2 text-sm text-parchment transition hover:bg-violet hover:text-gold sm:text-base"
                        >
                          {s.title}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </details>

                <Link to="/#faq" className={`whitespace-nowrap ${link}`}>
                  FAQ
                </Link>
              </nav>
            </div>

            {/* Controls */}
            <div className="flex shrink-0 items-center gap-1.5 sm:gap-3">
              <button
                onClick={onSound}
                aria-pressed={soundOn}
                aria-label={soundOn ? "Turn sound off" : "Turn sound on"}
                className="grid h-8 w-8 place-items-center rounded-full border border-gold/50 text-sm hover:border-gold sm:h-10 sm:w-10 sm:text-lg"
              >
                {soundOn ? "🔊" : "🔇"}
              </button>

              <Link
                to="/purchases"
                className="whitespace-nowrap rounded-full border border-gold/60 px-2.5 py-1 text-xs text-parchment/90 hover:border-gold hover:text-gold sm:px-4 sm:py-1.5 sm:text-base"
              >
                <span className="hidden sm:inline">Credits: </span>
                {isAdmin ? "∞" : credits}
                <span aria-hidden="true" className="ml-1 text-gold">⊕</span>
              </Link>
            </div>
          </div>
        </header>

        <div key={pathname} className="page-in flex-1"><Outlet /></div>

        <footer className="border-t border-gold/30 text-center text-base text-parchment/70">
          <div className="container-page py-8">
            <nav aria-label="Legal" className="flex flex-wrap justify-center gap-x-6 gap-y-2">
              <Link to="/terms" className={link}>Terms</Link>
              <Link to="/privacy" className={link}>Privacy</Link>
              <Link to="/cookies" className={link}>Cookies</Link>
              <Link to="/contact" className={link}>Contact</Link>
            </nav>
            <p className="mt-4 text-lg">Any question? <a href={`mailto:${SITE.email}`} className={link}>{SITE.email}</a></p>
            <p className="mt-2 text-lg">Tarot is for reflection and entertainment, not professional advice.</p>
            <p className="mt-3 text-lg text-parchment/60">
              {SITE.name} is designed &amp; built by{" "}
              <a
                href="https://your-link-here.com"
                target="_blank"
                rel="noopener noreferrer"
                className="font-semibold text-parchment/95 underline decoration-gold/70 underline-offset-4 transition hover:text-gold hover:decoration-gold"
              >
                JB <span className="text-gold">·</span> Jenish Bhimbla
              </a>
            </p>
            <p className="mt-1 text-lg">© {new Date().getFullYear()} {SITE.name}</p>
          </div>
        </footer>
      </div>

      <div className="pointer-events-none fixed bottom-2 right-3 z-40 select-none text-sm text-parchment/20">
        © {SITE.name}
      </div>
    </>
  );
}