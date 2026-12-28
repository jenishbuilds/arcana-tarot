import { useEffect, useLayoutEffect, useRef  } from "react";
import { Ambient, Sparkles } from "./Magic.jsx";
import { Link, Outlet, useLocation } from "react-router-dom";
import { SITE } from "../config.js";
import { SPREADS } from "../lib/deck.js";

const link = "text-parchment/80 underline-offset-4 hover:text-gold hover:underline text-lg";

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
      <header className="border-b border-gold/30">
      <div className="container-page flex flex-wrap items-center justify-between gap-x-6 gap-y-2 py-5">
          <Link to="/" className="font-title text-2xl text-gold">{SITE.name} ∞</Link>
        <div className="flex flex-wrap items-center gap-x-6 gap-y-1">
          <nav ref={navRef} aria-label="Main" className="flex items-center gap-5 text-lg">
            <details className="relative">
              <summary className="cursor-pointer list-none font-display text-parchment hover:text-gold">Tarot Readings ▾</summary>
              <ul className="absolute left-0 top-full z-20 mt-2 w-64 rounded-md border border-gold/40 bg-night p-2 shadow-xl">
                {SPREADS.map((s) => (
                  <li key={s.id}>
                    <Link to={`/spread_types/${s.id}`} onClick={(e) => e.currentTarget.closest("details").removeAttribute("open")}
                      className="block rounded px-3 py-2 hover:bg-violet hover:text-gold">{s.title}</Link>
                  </li>
                ))}
              </ul>
            </details>
            <Link to="/#faq" className={link}>FAQ</Link>
          </nav>
        </div>
        <div className="flex items-center gap-3">
          <button onClick={onSound} aria-pressed={soundOn} aria-label={soundOn ? "Turn sound off" : "Turn sound on"}
            className="rounded-full border border-gold/50 px-3 py-1 text-lg hover:border-gold">{soundOn ? "🔊" : "🔇"}</button>
          <Link to="/purchases" className="rounded-full border border-gold/60 px-4 py-1 text-parchment/90 hover:border-gold hover:text-gold">
            Credits: {isAdmin ? "∞" : credits} <span aria-hidden="true" className="ml-1 text-gold">⊕</span>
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
