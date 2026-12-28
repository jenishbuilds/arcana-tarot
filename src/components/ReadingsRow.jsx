import { Link } from "react-router-dom";
import { ART, Divider, LineCard } from "./LineArt.jsx";
import { SPREADS } from "../lib/deck.js";

// "Explore our other readings": shown at the bottom of every reading page
export default function ReadingsRow({ exclude }) {
  return (
    <section aria-labelledby="more" className="container-page pt-20 pb-32 text-center">
      <Divider />
      <h2 id="more" className="mt-8 font-title text-3xl text-parchment">Explore our other readings</h2>
      <ul className="mt-10 flex flex-wrap justify-center gap-x-8 gap-y-10">
        {SPREADS.filter((s) => s.id !== exclude).map((s) => (
          <li key={s.id} className="w-36">
            <Link to={`/spread_types/${s.id}`} className="group block transition-transform hover:-translate-y-2">
              <LineCard icon={ART[s.id][0]} numeral={ART[s.id][1]} className="mx-auto w-28" />
              <span className="mt-3 block font-display text-lg leading-tight text-[#b98cff] group-hover:text-gold">{s.title}</span>
              <span className="mt-1 block text-base leading-snug text-parchment/80">{s.blurb}</span>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}
