import { useState } from "react";
import { Route, Routes } from "react-router-dom";
import Layout from "./components/Layout.jsx";
import Home from "./pages/Home.jsx";
import ReadingPage from "./pages/ReadingPage.jsx";
import Credits from "./pages/Credits.jsx";
import CreditPacks from "./pages/CreditPacks.jsx";
import Contact from "./pages/Contact.jsx";
import NotFound from "./pages/NotFound.jsx";
import { Terms, Privacy, Cookies } from "./pages/Legal.jsx";
import { isSoundOn, setSound, sfx } from "./lib/sound.js";
import PageLoader from "./components/PageLoader.jsx";

export default function App() {
  // Admin mode: set VITE_ADMIN=true in .env.local, then restart `npm run dev`
  const isAdmin = import.meta.env.VITE_ADMIN === "true";

  const [credits, setCredits] = useState(() =>
    isAdmin ? Infinity : Number(localStorage.getItem("credits") ?? 8)
  );
  const [soundOn, setSoundOn] = useState(isSoundOn);

  const change = (delta) => {
    if (isAdmin) return; // admins are never charged
    const next = credits + delta;
    setCredits(next);
    localStorage.setItem("credits", next); // swap for your database later
  };
  const spend = (n) => change(-n);
  const add = (n) => change(n);

  const toggleSound = () => {
    const next = !soundOn;
    setSound(next);
    setSoundOn(next);
    if (next) sfx.pick();
  };

  return (
    <>
      <PageLoader />
      <Routes>
        <Route element={<Layout credits={credits} isAdmin={isAdmin} soundOn={soundOn} onSound={toggleSound} />}>
          <Route index element={<Home />} />
          <Route path="spread_types/:id" element={<ReadingPage credits={credits} onSpend={spend} />} />
          <Route path="purchases" element={<Credits credits={credits} isAdmin={isAdmin} onAdd={add} />} />
          <Route path="purchases/credits" element={<CreditPacks credits={credits} isAdmin={isAdmin} onAdd={add} />} />
          <Route path="terms" element={<Terms />} />
          <Route path="privacy" element={<Privacy />} />
          <Route path="cookies" element={<Cookies />} />
          <Route path="contact" element={<Contact />} />
          <Route path="*" element={<NotFound />} />
        </Route>
      </Routes>
    </>
  );
}
